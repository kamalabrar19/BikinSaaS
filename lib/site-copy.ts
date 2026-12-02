import type { Locale } from "./locale";

/**
 * Strings for the site chrome and the new pages. Business content (services,
 * prices, portfolio, FAQ) stays in content/copy.<locale>.ts; this file only
 * holds the labels around it. Both locales satisfy one interface, so a
 * missing English string is a type error.
 */

export interface StatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface StepCopy {
  title: string;
  body: string;
}

export interface SiteCopy {
  nav: {
    services: string;
    process: string;
    work: string;
    workflow: string;
    socialPackages: string;
    team: string;
    pricing: string;
    contact: string;
    menu: string;
    close: string;
    toLight: string;
    toDark: string;
    switchLang: string;
    primary: string;
  };
  hero: { scroll: string; scrollShort: string };
  marquee: string[];
  services: { eyebrow: string; customTitle: string; customBody: string };
  stats: { eyebrow: string; title: string; titleEm: string; items: StatItem[] };
  process: { eyebrow: string };
  team: { eyebrow: string; title: string; titleEm: string; lead: string; cta: string; empty: string };
  work: { eyebrow: string; viewAll: string; client: string; concept: string };
  pricing: {
    eyebrow: string;
    pageTitle: string;
    pageTitleEm: string;
    viewAll: string;
    order: string;
    orderAddOns: string;
    perMonthShort: string;
    chips: { from: string; dp: string; warranty: string };
    custom: { eyebrow: string; title: string; titleEm: string; body: string; action: string };
    how: { eyebrow: string; title: string; steps: StepCopy[] };
    policiesTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    titleEm: string;
    channels: string;
    whatsapp: string;
    whatsappBody: string;
    email: string;
    emailBody: string;
    place: string;
    formTitle: string;
    stepsTitle: string;
    steps: StepCopy[];
    seePricing: string;
  };
  portfolio: { eyebrow: string; title: string; titleEm: string; count: string; empty: string; filter: string };
  caseStudy: { gallery: { open: string; close: string; prev: string; next: string }; back: string; visit: string; similar: string; next: string; eyebrow: string; nextEyebrow: string };
  footer: { eyebrow: string; title: string; titleEm: string; pages: string; reach: string; toTop: string };
  common: { backHome: string; optional: string; close: string; more: string; talk: string; request: string; prices: string };
  floating: string;
}

const id: SiteCopy = {
  nav: {
    services: "Layanan",
    process: "Proses",
    work: "Portofolio",
    workflow: "Alur kerja",
    socialPackages: "Paket Sosial",
    team: "Tim",
    pricing: "Harga",
    contact: "Kontak",
    menu: "Buka menu",
    close: "Tutup menu",
    toLight: "Ganti ke tema terang",
    toDark: "Ganti ke tema gelap",
    switchLang: "Switch to English",
    primary: "Navigasi utama",
  },
  hero: {
    scroll: "Gulir untuk menjelajah",
    scrollShort: "Gulir",
  },
  marquee: [
    "Landing page",
    "Profil perusahaan",
    "Toko online",
    "Dashboard",
    "Produk SaaS",
    "Sistem khusus",
    "Otomasi WhatsApp",
    "Website SSB",
  ],
  services: {
    eyebrow: "Yang kami kerjakan",
    customTitle: "Tidak ada di daftar?",
    customBody: "Ceritakan saja. Kami bantu cari solusi yang paling pas.",
  },
  stats: {
    eyebrow: "Janji kami",
    title: "Harga jelas.",
    titleEm: "Proses jelas.",
    items: [
      { value: 9, label: "paket dengan harga tertulis" },
      { value: 399, prefix: "Rp", suffix: "rb", label: "harga paling murah" },
      { value: 14, suffix: " hari", label: "garansi bug setelah online" },
      { value: 24, suffix: " jam", label: "waktu balas di hari kerja" },
    ],
  },
  process: { eyebrow: "Cara kerja kami" },
  team: {
    eyebrow: "Tim kami",
    title: "Orang di balik",
    titleEm: "setiap proyek.",
    lead: "Anda bicara langsung dengan yang mengerjakan. Tanpa perantara.",
    cta: "Ngobrol dengan tim",
    empty: "Profil tim segera hadir.",
  },
  work: {
    eyebrow: "Hasil kerja",
    viewAll: "Lihat semua portofolio",
    client: "Proyek klien",
    concept: "Konsep",
  },
  pricing: {
    eyebrow: "Daftar harga",
    pageTitle: "Harga tertulis,",
    pageTitleEm: "tanpa kejutan.",
    viewAll: "Lihat daftar harga lengkap",
    order: "Pesan paket ini",
    orderAddOns: "Pesan tambahan ini",
    perMonthShort: "/bln",
    chips: { from: "Mulai", dp: "DP 50% di awal", warranty: "Garansi bug 14 hari" },
    custom: {
      eyebrow: "Butuh yang lain?",
      title: "Kebutuhan khusus?",
      titleEm: "Kita rancang bareng.",
      body: "Paket belum pas? Ceritakan targetnya. Kami siapkan lingkup, waktu, dan biaya tertulis. Tanpa kewajiban.",
      action: "Ajukan proyek custom",
    },
    how: {
      eyebrow: "Cara pesan",
      title: "Tiga langkah, tanpa ribet",
      steps: [
        {
          title: "Pilih paket atau ceritakan kebutuhan",
          body: "Klik pesan, atau isi form. Pesan WhatsApp tersusun otomatis.",
        },
        {
          title: "Terima penawaran tertulis",
          body: "Balasan dalam 1x24 jam kerja, lengkap dengan lingkup, waktu, dan biaya.",
        },
        {
          title: "Bayar DP 50%, kami mulai",
          body: "Kerja dimulai setelah DP. Pelunasan sebelum online.",
        },
      ],
    },
    policiesTitle: "Yang perlu Anda tahu",
  },
  contact: {
    eyebrow: "Mulai percakapan",
    title: "Ceritakan",
    titleEm: "kebutuhan Anda.",
    channels: "Atau hubungi langsung",
    whatsapp: "WhatsApp",
    whatsappBody: "Jalur paling cepat dibalas",
    email: "Email",
    emailBody: "Untuk dokumen dan brief panjang",
    place: "Lokasi",
    formTitle: "Form singkat",
    stepsTitle: "Setelah Anda kirim",
    steps: [
      { title: "Kami baca brief Anda", body: "Kebutuhan dan anggaran Anda langsung terbaca di WhatsApp kami." },
      { title: "Kami balas", body: "Dalam 1x24 jam kerja, dengan bahasa yang mudah dipahami." },
      { title: "Anda putuskan", body: "Tidak ada kewajiban sebelum Anda setuju dengan lingkup dan harganya." },
    ],
    seePricing: "Lihat daftar harga",
  },
  portfolio: {
    eyebrow: "Portofolio",
    title: "Pekerjaan",
    titleEm: "dan konsep.",
    count: "{count} proyek",
    empty: "Belum ada proyek di kategori ini.",
    filter: "Filter kategori",
  },
  caseStudy: {
    gallery: { open: "Lihat layar penuh", close: "Tutup", prev: "Sebelumnya", next: "Berikutnya" },
    back: "Semua portofolio",
    visit: "Kunjungi website",
    similar: "Saya mau yang mirip",
    next: "Proyek berikutnya",
    eyebrow: "Studi kasus",
    nextEyebrow: "Punya kebutuhan serupa?",
  },
  footer: {
    eyebrow: "Langkah berikutnya",
    title: "Punya ide?",
    titleEm: "Ayo wujudkan.",
    pages: "Halaman",
    reach: "Kontak",
    toTop: "Kembali ke atas",
  },
  common: {
    backHome: "Beranda",
    optional: "opsional",
    close: "Tutup",
    /* Short twins of long button labels, shown on narrow screens only. */
    more: "Selengkapnya",
    talk: "Hubungi",
    request: "Ajukan proyek",
    prices: "Lihat harga",
  },
  floating: "Chat kami",
};

const en: SiteCopy = {
  nav: {
    services: "Services",
    process: "Process",
    work: "Portfolio",
    workflow: "Workflow",
    socialPackages: "Social packages",
    team: "Team",
    pricing: "Pricing",
    contact: "Contact",
    menu: "Open menu",
    close: "Close menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    switchLang: "Ganti ke Bahasa Indonesia",
    primary: "Main navigation",
  },
  hero: {
    scroll: "Scroll to explore",
    scrollShort: "Scroll",
  },
  marquee: [
    "Landing pages",
    "Company profiles",
    "Online stores",
    "Dashboards",
    "SaaS products",
    "Custom systems",
    "WhatsApp automation",
    "Football school sites",
  ],
  services: {
    eyebrow: "What we build",
    customTitle: "Not on the list?",
    customBody: "Just tell us. We'll help find the solution that fits.",
  },
  stats: {
    eyebrow: "Our promise",
    title: "Clear prices.",
    titleEm: "Clear process.",
    items: [
      { value: 9, label: "packages with published prices" },
      { value: 399, prefix: "Rp", suffix: "k", label: "lowest starting price" },
      { value: 14, suffix: " days", label: "bug warranty after launch" },
      { value: 24, suffix: " hrs", label: "reply time on working days" },
    ],
  },
  process: { eyebrow: "How we work" },
  team: {
    eyebrow: "Our team",
    title: "The people behind",
    titleEm: "every project.",
    lead: "You talk directly to the people doing the work. No middlemen.",
    cta: "Talk to the team",
    empty: "Team profiles are coming soon.",
  },
  work: {
    eyebrow: "Our work",
    viewAll: "See the full portfolio",
    client: "Client project",
    concept: "Concept",
  },
  pricing: {
    eyebrow: "Price list",
    pageTitle: "Published prices,",
    pageTitleEm: "no surprises.",
    viewAll: "See the full price list",
    order: "Order this package",
    orderAddOns: "Order these add-ons",
    perMonthShort: "/mo",
    chips: { from: "From", dp: "50% deposit upfront", warranty: "14-day bug warranty" },
    custom: {
      eyebrow: "Need something else?",
      title: "Something custom?",
      titleEm: "Let's design it together.",
      body: "No package fits? Tell us your goal. We prepare the scope, timeline and a written price. No obligation.",
      action: "Request a custom project",
    },
    how: {
      eyebrow: "How to order",
      title: "Three steps, no hassle",
      steps: [
        {
          title: "Pick a package or describe your need",
          body: "Hit order, or fill in the form. The WhatsApp message writes itself.",
        },
        {
          title: "Get a written quote",
          body: "We reply within one working day with scope, timeline and price.",
        },
        {
          title: "Pay a 50% deposit, we start",
          body: "Work starts after the deposit. The balance is due before launch.",
        },
      ],
    },
    policiesTitle: "Good to know",
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "Tell us",
    titleEm: "what you need.",
    channels: "Or reach us directly",
    whatsapp: "WhatsApp",
    whatsappBody: "The fastest way to get a reply",
    email: "Email",
    emailBody: "For documents and long briefs",
    place: "Location",
    formTitle: "Quick brief",
    stepsTitle: "After you send it",
    steps: [
      { title: "We read your brief", body: "Your needs and budget land straight in our WhatsApp." },
      { title: "We reply", body: "Within one working day, in plain language." },
      { title: "You decide", body: "Nothing is binding until you agree to the scope and price." },
    ],
    seePricing: "See the price list",
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Work",
    titleEm: "and concepts.",
    count: "{count} projects",
    empty: "No projects in this category yet.",
    filter: "Filter by category",
  },
  caseStudy: {
    gallery: { open: "View full screen", close: "Close", prev: "Previous", next: "Next" },
    back: "All work",
    visit: "Visit website",
    similar: "I want something similar",
    next: "Next project",
    eyebrow: "Case study",
    nextEyebrow: "Got a similar need?",
  },
  footer: {
    eyebrow: "Next step",
    title: "Got an idea?",
    titleEm: "Let's build it.",
    pages: "Pages",
    reach: "Contact",
    toTop: "Back to top",
  },
  common: {
    backHome: "Home",
    optional: "optional",
    close: "Close",
    more: "More",
    talk: "Contact",
    request: "Request project",
    prices: "See prices",
  },
  floating: "Chat with us",
};

export const siteCopy: Record<Locale, SiteCopy> = { id, en };
