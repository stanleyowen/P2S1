// Public, non-personal content for each edition. Participant records are NOT here —
// they are served by the API in /server and never shipped in the site bundle.
//
// Text is written in both site languages (see src/i18n). Competition names stay in their
// official English form: they match the names the results API returns.

import type { Localized } from "@/i18n/config";

export type Category = { name: Localized; items: string[] };

export type EditionCopy = {
  /** One-line hook under the title. */
  tagline: string;
  /** Meaning of the theme word (the word itself is not translated). */
  themeMeaning?: string;
  period: string;
  finale?: string;
  summary: string;
  story: string[];
};

export type Edition = {
  year: number;
  slug: string;
  /** Edition number, e.g. 27 for P2S1 XXVII. */
  number: number;
  roman: string;
  theme?: string;
  hero: string;
  heroPosition?: string;
  logo: string;
  og: string;
  /** Headline numbers. Left out until an edition's official figures are known. */
  stats?: Stats;
  /** Whether the results API has this year's data (participant search + champions board). */
  results: boolean;
  /** Results cover only the publicly announced winners, not every participant (shows a disclaimer). */
  winnersOnly?: boolean;
  /** Podium is official but the other entries were rebuilt and may miss a few (shows a note). */
  partialEntries?: boolean;
  copy: Localized<EditionCopy>;
  /** The official competition list; empty hides the section. */
  categories: Category[];
};

export type Stats = { participants: number; competitions: number; entries: number; podium: number };

export const SITE = {
  name: "Pekan Prestasi Sutomo 1",
  short: "P2S1",
  url: "https://p2s1.stanleyowen.com",
  organiser: "OSIS SMA Sutomo 1 Medan",
  contact: "me@stanleyowen.com",
  repo: "https://github.com/stanleyowen/P2S1",
};

const CATEGORY = {
  academic: { en: "Academic", id: "Akademik" },
  language: { en: "Language & speaking", id: "Bahasa & berbicara" },
  art: { en: "Art & design", id: "Seni & desain" },
  performing: { en: "Performing arts", id: "Seni pertunjukan" },
  sports: { en: "Sports & games", id: "Olahraga & permainan" },
} satisfies Record<string, Localized>;

export const EDITIONS: Edition[] = [
  {
    year: 2026,
    slug: "2026",
    number: 29,
    roman: "XXIX",
    hero: "2026/opening-dance",
    heroPosition: "50% 45%",
    logo: "logos/2026",
    og: "/og/og-2026.jpg",
    // From OSIS's Instagram winner captions (posted August 2026); no participant list yet.
    // Dates from the photos' capture times: Week 1 from 13 Jan, opening 24 Jan, Puncak 14 Mar (morning).
    results: true,
    winnersOnly: true,
    copy: {
      en: {
        tagline: "Six weeks of competitions, from a pop-art opening to a Saturday finale.",
        period: "January – March 2026",
        finale: "14 March 2026 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Six weeks of competitions from mid-January, opened in the school courtyard and closed with Puncak P2S1 on 14 March 2026.",
        story: [
          "The 29th P2S1 opened on the morning of 24 January 2026 in the school courtyard, with speeches, dance, martial arts and live music in front of a pop-art backdrop.",
          "Over six weeks, students sat olympiads, debated in three languages, wrote, designed and played. New this year were MonsoonSim, a business simulation, and a scientific paper competition (karya tulis ilmiah).",
          "Puncak P2S1 closed the edition with class choirs, dance, bands and solo performances, and XII MIA-02 was crowned overall champion (juara umum).",
        ],
      },
      id: {
        tagline: "Enam minggu perlombaan, dari pembukaan bergaya pop art hingga puncak di hari Sabtu.",
        period: "Januari – Maret 2026",
        finale: "14 Maret 2026 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Enam minggu perlombaan sejak pertengahan Januari, dibuka di halaman sekolah dan ditutup dengan Puncak P2S1 pada 14 Maret 2026.",
        story: [
          "P2S1 ke-29 dibuka pada pagi hari 24 Januari 2026 di halaman sekolah, dengan sambutan, tari, bela diri, dan musik langsung di depan latar bergaya pop art.",
          "Selama enam minggu, siswa mengerjakan olimpiade, berdebat dalam tiga bahasa, menulis, mendesain, dan bertanding. Lomba baru tahun ini adalah MonsoonSim, sebuah simulasi bisnis, dan karya tulis ilmiah.",
          "Puncak P2S1 menutup edisi ini dengan paduan suara kelas, tari, band, dan penampilan solo, serta penobatan XII MIA-02 sebagai juara umum.",
        ],
      },
    },
    // Every competition in the 2026 winners' captions (olympiads were also split by grade).
    categories: [
      {
        name: CATEGORY.academic,
        items: ["Math Olympiad", "Physics Olympiad", "Chemistry Olympiad", "Biology Olympiad", "Economics Olympiad", "Geography Olympiad", "English Olympiad", "Battle of Brains", "Competitive Programming", "Business Idea", "MonsoonSim", "Scientific Paper", "Spelling Bee"],
      },
      {
        name: CATEGORY.language,
        items: ["English Debate", "Indonesian Debate", "Mandarin Debate", "English Storytelling", "Mandarin Poetry", "English Public Speaking", "Mandarin Public Speaking", "Indonesian Writing", "English Writing", "Mandarin Writing", "English Newscasting", "Indonesian Newscasting"],
      },
      {
        name: CATEGORY.art,
        items: ["Object Sketch", "Crayon", "Manga", "Graphic Design", "Interior Design", "Fashion Design", "Photography", "Cinematography"],
      },
      { name: CATEGORY.performing, items: ["Vocal Solo", "Dance Solo", "Class Choir Battle", "Musical Instrument", "Band"] },
      {
        name: CATEGORY.sports,
        items: ["Basketball", "Badminton", "Table Tennis", "Karate", "Tug of War", "Terompah", "Esports", "Chess", "Scrabble", "Rubik's Cube"],
      },
    ],
  },
  {
    year: 2025,
    slug: "2025",
    number: 28,
    roman: "XXVIII",
    theme: "Areté",
    hero: "2025/finale-colour",
    heroPosition: "50% 30%",
    logo: "logos/2025",
    og: "/og/og-2025.jpg",
    // Participants from the registration forms; podium from the official OSIS winners' recap.
    // `competitions` counts the recap's 63 podium events (olympiads split by grade).
    stats: { participants: 1329, competitions: 63, entries: 2966, podium: 395 },
    results: true,
    partialEntries: true,
    copy: {
      en: {
        tagline: "Seven weeks of competitions, crowned on the auditorium stage.",
        themeMeaning: "Greek for excellence in every form, and for reaching your full potential",
        period: "January – March 2025",
        finale: "10 & 11 March 2025 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Seven weeks of academics, language, arts and sport, closed by a two-day Puncak P2S1 on 10 and 11 March 2025.",
        story: [
          "The 28th P2S1 took its look from Greek myth: marble columns on stage, a laurel-wreathed logo, and weekly recaps that climbed from the underworld to Olympus.",
          "Over seven weeks, students sat olympiads, debated, coded, sketched and painted, and competed in everything from basketball and badminton to chess, Scrabble and tug of war.",
          "Puncak P2S1 filled two afternoons with class choirs, dance, bands and solo performances, then crowned the overall champions (juara umum) on stage.",
        ],
      },
      id: {
        tagline: "Tujuh minggu perlombaan, dimahkotai di panggung auditorium.",
        themeMeaning: "bahasa Yunani untuk keunggulan dalam segala bentuk, dan mewujudkan potensi diri sepenuhnya",
        period: "Januari – Maret 2025",
        finale: "10 & 11 Maret 2025 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Tujuh minggu lomba akademik, bahasa, seni, dan olahraga, ditutup dengan Puncak P2S1 selama dua hari pada 10 dan 11 Maret 2025.",
        story: [
          "P2S1 ke-28 mengambil inspirasi dari mitologi Yunani: pilar marmer di panggung, logo berhias karangan daun salam, dan rangkuman mingguan yang mendaki dari dunia bawah hingga ke Olympus.",
          "Selama tujuh minggu, siswa mengerjakan olimpiade, berdebat, menulis kode, membuat sketsa dan melukis, serta bertanding, mulai dari basket dan bulu tangkis hingga catur, Scrabble, dan tarik tambang.",
          "Puncak P2S1 mengisi dua sore dengan paduan suara kelas, tari, band, dan penampilan solo, lalu menobatkan juara umum di atas panggung.",
        ],
      },
    },
    // Every competition in the official 2025 winners' recap (olympiads were also split by grade).
    categories: [
      {
        name: CATEGORY.academic,
        items: ["Math Olympiad", "Physics Olympiad", "Chemistry Olympiad", "Biology Olympiad", "Economics Olympiad", "Geography Olympiad", "English Olympiad", "Battle of Brains", "Competitive Programming", "Web Design", "Business Idea", "Spelling Bee"],
      },
      {
        name: CATEGORY.language,
        items: ["English Debate", "Indonesian Debate", "Mandarin Debate", "English Storytelling", "Mandarin Poetry", "Indonesian Writing", "English Writing", "Mandarin Writing", "Public Speaking", "English Newscasting", "Indonesian Newscasting"],
      },
      {
        name: CATEGORY.art,
        items: ["Object Sketch", "Crayon", "Watercolor", "Manga", "Graphic Design", "Interior Design", "Fashion Design", "Photography", "Cinematography"],
      },
      { name: CATEGORY.performing, items: ["Vocal Solo", "Dance Solo", "Class Choir Battle", "Musical Instrument", "Band"] },
      {
        name: CATEGORY.sports,
        items: ["Basketball", "Badminton", "Table Tennis", "Karate", "Tug of War", "Terompah", "Esports", "Chess", "Scrabble", "Rubik's Cube"],
      },
    ],
  },
  {
    year: 2024,
    slug: "2024",
    number: 27,
    roman: "XXVII",
    theme: "Amelioration",
    hero: "2024/terompah",
    heroPosition: "60% 35%",
    logo: "logos/2024",
    og: "/og/og-2024.jpg",
    stats: { participants: 1319, competitions: 47, entries: 2558, podium: 339 },
    results: true,
    copy: {
      en: {
        tagline: "One idea: get better.",
        themeMeaning: "to improve, or to make something better",
        period: "January – March 2024",
        finale: "6 & 7 March 2024 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Two months of academics, arts, sports and content creation, closed by a two-day finale on 6 and 7 March 2024.",
        story: [
          "The 27th P2S1 carried the theme Amelioration: to improve, or to make something better.",
          "Competitions ran from the first week of January to the last week of February 2024, followed by the two-day finale, Puncak P2S1.",
          "Congratulations to the winners, and thank you to everyone who took part. If you missed the top three, don’t be discouraged: work hard and never give up!",
        ],
      },
      id: {
        tagline: "Satu tujuan: menjadi lebih baik.",
        themeMeaning: "memperbaiki, atau menjadikan sesuatu lebih baik",
        period: "Januari – Maret 2024",
        finale: "6 & 7 Maret 2024 · Auditorium Yayasan Perguruan Sutomo",
        summary: "Dua bulan lomba akademik, seni, olahraga, dan pembuatan konten, ditutup dengan puncak acara selama dua hari pada 6 dan 7 Maret 2024.",
        story: [
          "P2S1 ke-27 mengusung tema Amelioration: memperbaiki, atau menjadikan sesuatu lebih baik.",
          "Perlombaan berlangsung dari minggu pertama Januari hingga minggu terakhir Februari 2024, disusul Puncak P2S1 selama dua hari.",
          "Selamat kepada para juara, dan terima kasih kepada semua peserta. Bagi yang belum masuk tiga besar, jangan berkecil hati: terus berusaha dan jangan pernah menyerah!",
        ],
      },
    },
    categories: [
      {
        name: CATEGORY.academic,
        items: ["Math Olympiad", "Physics Olympiad", "Chemistry Olympiad", "Biology Olympiad", "Economics and Accounting Olympiad", "Geography Olympiad", "English Olympiad", "Battle of Brains", "Competitive Programming", "Business Idea"],
      },
      {
        name: CATEGORY.language,
        items: ["English Debate", "Indonesian Debate", "Mandarin Debate", "English Storytelling", "Mandarin Storytelling", "English Essay Writing", "Indonesian Essay Writing", "Mandarin Essay Writing", "Public Speaking", "Newscasting"],
      },
      {
        name: CATEGORY.art,
        items: ["Object Sketch", "Watercolor", "Crayon", "Manga", "Graphic Design", "Interior Design", "Fashion Design", "Photography", "Cinematography"],
      },
      { name: CATEGORY.performing, items: ["Vocal Solo", "Dance Solo", "Class Choir Battle", "Musical Instrument"] },
      {
        name: CATEGORY.sports,
        items: ["Basketball", "Badminton", "Table Tennis", "Karate", "Tug of War", "Terompah", "Esports", "Chess", "Scrabble", "Rubik's Cube"],
      },
    ],
  },
  {
    year: 2023,
    slug: "2023",
    number: 26,
    roman: "XXVI",
    hero: "2023/finale-stage",
    heroPosition: "50% 45%",
    logo: "logos/2023",
    og: "/og/og-2023.jpg",
    stats: { participants: 1609, competitions: 48, entries: 3192, podium: 356 },
    results: true,
    copy: {
      en: {
        tagline: "Back on stage after two years online.",
        period: "January – March 2023",
        finale: "3 & 6 March 2023 · Auditorium Yayasan Perguruan Sutomo",
        summary: "The first in-person P2S1 after two years of the pandemic, closed by a two-day finale on 3 and 6 March 2023.",
        story: [
          "After two years of the pandemic, the 26th P2S1 brought the competitions back in person.",
          "It ran from the first week of January to the first week of March 2023, closing with a two-day finale, Puncak P2S1.",
          "Congratulations to all of the champions, and thank you to every student who took part. If you missed the top three, there is always room to grow.",
        ],
      },
      id: {
        tagline: "Kembali ke panggung setelah dua tahun daring.",
        period: "Januari – Maret 2023",
        finale: "3 & 6 Maret 2023 · Auditorium Yayasan Perguruan Sutomo",
        summary: "P2S1 tatap muka pertama setelah dua tahun pandemi, ditutup dengan puncak acara selama dua hari pada 3 dan 6 Maret 2023.",
        story: [
          "Setelah dua tahun pandemi, P2S1 ke-26 kembali menghadirkan lomba secara tatap muka.",
          "Acara berlangsung dari minggu pertama Januari hingga minggu pertama Maret 2023, ditutup dengan Puncak P2S1 selama dua hari.",
          "Selamat kepada semua juara, dan terima kasih kepada setiap siswa yang ikut serta. Bagi yang belum masuk tiga besar, selalu ada ruang untuk berkembang.",
        ],
      },
    },
    categories: [
      {
        name: CATEGORY.academic,
        items: ["Math Olympiad", "Physics Olympiad", "Chemistry Olympiad", "Biology Olympiad", "Economics Olympiad", "Economics and Accounting Olympiad", "Geography Olympiad", "English Olympiad", "Battle of Brains", "Competitive Programming", "Business Idea"],
      },
      {
        name: CATEGORY.language,
        items: ["English Debate", "Indonesian Debate", "Mandarin Debate", "English Storytelling", "Mandarin Storytelling", "English Essay Writing", "Indonesian Essay Writing", "Mandarin Essay Writing", "Public Speaking", "Newscasting"],
      },
      {
        name: CATEGORY.art,
        items: ["Sketch", "Watercolor", "Crayon", "Manga", "Graphic Design", "Interior Design", "Fashion Design", "Certificate Design", "Photography", "A Timeless Activity"],
      },
      { name: CATEGORY.performing, items: ["Vocal Solo", "Dance Solo", "Dance Group", "Class Choir Battle", "Musical Instrument"] },
      {
        name: CATEGORY.sports,
        items: ["Basketball", "Badminton", "Table Tennis", "Karate", "Tug of War", "Terompah", "Esports", "Chess", "Scrabble", "Rubik's Cube"],
      },
    ],
  },
];

export const getEdition = (slug: string) => EDITIONS.find((e) => e.slug === slug);

/** Editions whose official figures are known — the only ones the totals add up. */
export const COUNTED = EDITIONS.filter((e): e is Edition & { stats: Stats } => !!e.stats);

export const TOTALS = COUNTED.reduce(
  (t, e) => ({
    competitions: t.competitions + e.stats.competitions,
    entries: t.entries + e.stats.entries,
    podium: t.podium + e.stats.podium,
    participants: t.participants + e.stats.participants,
  }),
  { competitions: 0, entries: 0, podium: 0, participants: 0 },
);

/** The newest edition, and the newest one with searchable results. */
export const LATEST = EDITIONS[0]!;
export const LATEST_WITH_RESULTS = EDITIONS.find((e) => e.results)!;
