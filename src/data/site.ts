/**
 * CREW — everything you'd change lives here: the developer, the words and the agents that build the hero when
 * the page opens.
 */
export const SITE = {
  name: ["PRAVEEN", "MANJUNATHA"],
  hello: "Hello, I'm",
  role: "Freelance Web Developer · React & Flutter · MCA (AI & ML)",
  title: "Praveen Manjunatha Patel — Freelance Web & App Developer",
  description:
    "Praveen Manjunatha Patel — Freelance web developer pursuing MCA in AI & ML at Jain Online. Building with React, Next.js, TypeScript, Tailwind CSS, Supabase, Flutter & Firebase.",
  logo: "pm",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/contact" },
  ],
  talk: "Let's talk",
  intro:
    "Freelance web developer pursuing MCA in AI & ML at Jain Online. Built and deployed React web applications alongside Flutter & Firebase mobile apps.",
  primary: { label: "View work", href: "/#work" },
  secondary: { label: "Contact page", href: "/contact" },
  /** the file name shown in the hero's toolbar, like a design file */
  file: "praveen-manjunatha / portfolio-2026",
  stats: [
    { value: 2, suffix: "", label: "React apps deployed", pad: true },
    { value: 2, suffix: "", label: "Flutter apps built", pad: true },
    { value: 5, suffix: "", label: "Web app built", pad: true },
  ],
  available: "Freelance Open — 2026",
  coords: "12.9308° N, 77.5838° E — Bengaluru",
  version: "© 2026 — v1.0",
  /**
   * The portrait: a black-and-white cut-out on a transparent background (PNG or WebP), about 1200 × 1600.
   * Leave it empty to show the drawn placeholder.
   */
  portrait: "/portrait.webp",
  /** how many agent cursors build the page, and how many layers the status counts */
  agents: 24,
  layers: 284,
};

/** the core stack & tools */
export const CLIENTS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "Flutter",
  "Dart",
  "Firebase",
  "Figma",
  "AI & ML",
  "Android Studio",
  "MySQL",
  "HTML",
  "CSS",
  "SQL",
];

export type WorkItem = {
  id: string;
  name: string;
  kind: string;
  tags: string[];
  what: string;
  year: number;
  role: string;
  img: string;
  url?: string;
};

/**
 * The work grid. `img` is a 16:10 cover in public/work/ (leave it empty for the typographic stand-in);
 * `tags` match the filter pills above the grid, and `url` redirects when freelance work is clicked.
 */
export const WORK: WorkItem[] = [
  {
    id: "two-poynt",
    name: "Two Poynt",
    kind: "Web · Freelance",
    tags: ["React", "Freelance", "Deployed"],
    what: "Real estate website",
    year: 2026,
    role: "Freelance Web · React",
    img: "",
    url: "https://twopoynt.com",
  },
  {
    id: "reelxpress",
    name: "Reelxpress",
    kind: "Web · Freelance",
    tags: ["React", "Freelance", "Deployed"],
    what: "Mobile reel videographer",
    year: 2026,
    role: "Freelance Web · React",
    img: "",
    url: "https://reelxpress.com",
  },
  {
    id: "cartify",
    name: "Cartify",
    kind: "Mobile · E-Commerce",
    tags: ["Flutter", "Firebase", "Figma"],
    what: "Android e-commerce app with Flutter & Firebase",
    year: 2025,
    role: "Flutter · Firebase · Figma",
    img: "",
  },
  {
    id: "fintrack-pro",
    name: "FinTrack Pro",
    kind: "Mobile · Finance",
    tags: ["Flutter", "Figma"],
    what: "Local-first personal finance & expense tracker",
    year: 2025,
    role: "Flutter · Dart · Figma",
    img: "",
  },
];
export const FILTERS = ["All", "React", "Flutter", "Firebase", "Freelance"];

/** certifications & academic milestones */
export const AWARDS = {
  total: 7,
  title: ["Verified.", "Credentials."],
  line: "Three mobile & UI certifications, completed BCA, and currently pursuing an MCA in AI & ML at Jain Online alongside freelance web work.",
  list: [
    { year: "MCA", award: "Jain Online — MCA in Artificial Intelligence & Machine Learning", project: "Pursuing" },
    { year: "2025", award: "Full-Stack Mobile Development: Flutter, Figma & Firebase", project: "Udemy · Oct 2025" },
    { year: "2025", award: "Get Started with Android App Development", project: "Coursera · Feb 2025" },
    { year: "2025", award: "Introduction to Android Mobile Application Development", project: "Feb 2025" },
    { year: "BCA", award: "Jain (Deemed-To-Be-University), Jayanagar — InfoSec & Mobile App Dev", project: "CGPA 7.60" },
    { year: "PUC", award: "St. Francis Composite PU College, Koramangala — Commerce", project: "94.50%" },
    { year: "SSLC", award: "DBM and RJS School, Koramangala", project: "75%" },
  ],
};

/** how a project goes, one step per card on the sideways track */
export const STEPS = [
  { n: "01", title: "Scope", text: "Align on goals, user flows, and technical requirements for freelance web or mobile engagements.", out: "Requirements · Architecture" },
  { n: "02", title: "Design", text: "Craft high-fidelity, responsive interfaces and component systems in Figma.", out: "Figma UI · Prototypes" },
  { n: "03", title: "Build", text: "Develop production React web applications and Flutter mobile apps backed by Firebase or SQL.", out: "React · Flutter · Firebase" },
  { n: "04", title: "Deploy", text: "Optimize performance, test across devices, and ship live production builds.", out: "Live Deploy · QA · Support" },
];

export const ABOUT = {
  lead: "I'm Praveen Manjunatha Patel — a Freelance Web Developer pursuing an MCA in AI & ML at Jain Online after completing my BCA. I have developed and deployed 2 React web applications alongside Flutter & Firebase mobile apps.",
  facts: [
    ["Role", "Freelance Web Dev"],
    ["Pursuing", "MCA · AI & ML (Jain Online)"],
    ["Deployed", "2 React Web Apps"],
    ["Based in", "Bengaluru, IN"],
  ],
  tools: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "Flutter",
    "Dart",
    "Firebase",
    "Figma",
    "Android Studio",
    "MySQL",
    "SQL",
    "HTML",
    "CSS",
    "AI & ML (MCA)",
    "Creativity & Design Thinking",
    "Time Management",
    "Adaptability",
  ],
};

export const QUOTES = [
  {
    text: "Working as a freelance web developer — I have developed and deployed 2 React web applications alongside Flutter & Firebase mobile apps.",
    who: "Freelance Practice",
    role: "Praveen Manjunatha Patel",
  },
  {
    text: "Currently pursuing an MCA in Artificial Intelligence & Machine Learning at Jain Online while building production web experiences.",
    who: "Academic Focus",
    role: "MCA in AI & ML · Jain Online",
  },
  {
    text: "Actively involved in investing in cryptocurrencies and stocks, building hands-on skills in technical analysis and risk management.",
    who: "Extra-Curricular",
    role: "Crypto & Stock Market Investor",
  },
];

export const CONTACT = {
  big: ["Let's build", "something."],
  email: "praveenmanjunatha.online.in@gmail.com",
  phone: "+91 8431912122",
  zone: "Asia/Kolkata",
  scopes: ["React Web App", "Flutter Mobile App", "UI / Figma Design", "Firebase / Backend"],
  timelines: ["ASAP", "2–4 Weeks", "1–2 Months", "Flexible"],
  socials: [
    ["GitHub", "https://github.com/PraveenBujji2005"],
    ["Email", "mailto:praveenmanjunatha.online.in@gmail.com"],
    ["Phone", "tel:+918431912122"],
  ],
};
