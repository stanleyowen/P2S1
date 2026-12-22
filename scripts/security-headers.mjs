#!/usr/bin/env node
// Post-build: generate a strict Content-Security-Policy for the static export.
//
// Next.js (App Router) inlines small bootstrap <script> tags into every page. Instead of
// allowing 'unsafe-inline', we hash each inline script/style and allow exactly those hashes.
// Browsers enforce two policies together, and a resource must pass both:
//   • a <meta> policy in each page, holding only that page's hashes (the strict script/style rules)
//   • one short header for every response in out/_headers (Netlify reads it alongside netlify.toml),
//     which also sets what <meta> cannot, such as frame-ancestors.
// The hashes stay out of the header because it is sent with every image and script too: all pages'
// hashes together came to 18 KB per response.
// Any script injected later (XSS, a compromised third party) has no matching hash and is blocked.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT = path.resolve(import.meta.dirname, "../out");
if (!fs.existsSync(OUT)) throw new Error("out/ not found — run `next build` first");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const sha = (s) => `'sha256-${crypto.createHash("sha256").update(s, "utf8").digest("base64")}'`;

let api = "";
try {
  if (process.env.NEXT_PUBLIC_API_URL) api = new URL(process.env.NEXT_PUBLIC_API_URL).origin;
} catch {
  throw new Error(`NEXT_PUBLIC_API_URL is not a valid URL: ${process.env.NEXT_PUBLIC_API_URL}`);
}

const NON_EXEC = /\btype\s*=\s*["']?(application\/(ld\+)?json|text\/template)/i;
const CHARSET = /<meta charset="utf-8"\s*\/?>/i;

// Rules shared by the header and every page.
const common = [
  "default-src 'self'",
  "style-src-attr 'unsafe-inline'", // React `style={{…}}` props (image placeholders, object-position)
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${api ? " " + api : ""}`,
  "manifest-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "worker-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
];

const pages = walk(OUT).filter((f) => f.endsWith(".html"));
let largest = 0;
for (const file of pages) {
  const name = path.relative(OUT, file);
  const html = fs.readFileSync(file, "utf8");
  if (/http-equiv="content-security-policy"/i.test(html)) throw new Error(`${name} already has a CSP — run \`next build\` again first.`);
  const scripts = new Set();
  const styles = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/.test(attrs) || NON_EXEC.test(attrs) || body.length === 0) continue;
    scripts.add(sha(body));
  }
  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) if (body.length) styles.add(sha(body));
  if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ""))) {
    throw new Error(`Inline event handler found in ${name} — CSP would block it.`);
  }

  const csp = [...common, ["script-src 'self'", ...scripts].join(" "), ["style-src 'self'", ...styles].join(" ")].join("; ");
  // The policy only covers what follows it, so it must come before the first script.
  const at = CHARSET.exec(html);
  const firstScript = html.search(/<script\b/i);
  if (!at || (firstScript !== -1 && at.index > firstScript)) throw new Error(`No <meta charset> before the first script in ${name} — nowhere safe to put the CSP.`);
  const end = at.index + at[0].length;
  fs.writeFileSync(file, `${html.slice(0, end)}<meta http-equiv="Content-Security-Policy" content="${csp}"/>${html.slice(end)}`);
  largest = Math.max(largest, scripts.size);
}

// 'unsafe-inline' here does not loosen anything: each page's own policy still demands a matching hash.
const header = [...common, "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "frame-ancestors 'none'", "upgrade-insecure-requests"].join("; ");
fs.writeFileSync(path.join(OUT, "_headers"), `/*\n  Content-Security-Policy: ${header}\n`);
console.log(`security-headers: CSP added to ${pages.length} pages (up to ${largest} script hashes each), ${header.length}-byte header; connect-src ${api || "(self only)"}`);
