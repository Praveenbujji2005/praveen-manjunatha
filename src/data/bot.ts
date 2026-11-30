export type BotQA = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  action?: { label: string; href: string };
};

export const BOT_GREETING =
  "Hi, I am Bujji, Praveen's AI assistant. Choose a question below or type your own to learn about his React, Next.js, TypeScript, Tailwind CSS, Supabase & Flutter work, MCA in AI & ML, or how to contact him.";

export const BOT_QA: BotQA[] = [
  {
    id: "who",
    question: "Who is Praveen?",
    keywords: ["who", "praveen", "manjunatha", "patel", "about", "bio", "background", "bengaluru", "location", "bujji"],
    answer:
      "Praveen Manjunatha Patel is a Freelance Web Developer based in Bengaluru, India. He is currently pursuing an MCA in Artificial Intelligence & Machine Learning at Jain Online after completing his BCA at Jain University.",
  },
  {
    id: "freelance-sites",
    question: "Two Poynt & Reelxpress",
    keywords: ["two poynt", "twopoynt", "reelxpress", "reel", "real estate", "videographer", "freelance", "client", "website", "live"],
    answer:
      "As a freelance web developer, Praveen built and deployed Two Poynt (a real estate website at twopoynt.com) and Reelxpress (a mobile reel videographer site at reelxpress.com). Clicking either project card in Selected Work redirects directly to its live website.",
    action: { label: "View Selected Work →", href: "/#work" },
  },
  {
    id: "react-apps",
    question: "React & web apps",
    keywords: ["react", "next", "nextjs", "typescript", "tailwind", "supabase", "web", "deployed", "frontend", "html", "css", "5", "built"],
    answer:
      "Praveen has built 5 web apps in total using React, Next.js, TypeScript, Tailwind CSS, and Supabase, including 2 deployed production React web applications for freelance clients (Two Poynt and Reelxpress).",
  },
  {
    id: "flutter-apps",
    question: "Flutter mobile apps",
    keywords: ["flutter", "mobile", "android", "cartify", "fintrack", "dart", "app", "firebase", "ecommerce", "expense"],
    answer:
      "He has built 2 Flutter & Dart mobile apps designed in Figma: Cartify (an Android e-commerce app using Firebase Authentication and Cloud Firestore) and FinTrack Pro (a local-first personal finance & expense tracker with visual analytics).",
  },
  {
    id: "education",
    question: "Education & MCA",
    keywords: ["mca", "bca", "puc", "sslc", "jain", "online", "college", "degree", "education", "academic", "ai", "ml", "cgpa", "study"],
    answer:
      "Praveen is currently pursuing an MCA in AI & ML at Jain Online. He completed his BCA in Information Security & Mobile Application Development at Jain (Deemed-To-Be-University), Jayanagar (CGPA 7.60), PUC Commerce at St. Francis Composite PU College (94.50%), and SSLC at DBM and RJS School (75%).",
  },
  {
    id: "skills",
    question: "Skills & certifications",
    keywords: ["skill", "stack", "tool", "tech", "figma", "mysql", "sql", "cert", "udemy", "coursera", "android studio", "soft", "tailwind", "supabase", "typescript", "next"],
    answer:
      "Core stack: React, Next.js, TypeScript, Tailwind CSS, Supabase, Flutter, Dart, Firebase, Figma, Android Studio, MySQL, SQL, HTML, CSS, and AI & ML coursework. Certifications: Full-Stack Mobile Development (Udemy, Oct 2025), Get Started with Android App Development (Coursera, Feb 2025), and Introduction to Android Mobile Application Development (Feb 2025).",
  },
  {
    id: "contact",
    question: "How to contact or hire?",
    keywords: ["contact", "hire", "email", "phone", "call", "reach", "work together", "project", "available", "availability", "quote"],
    answer:
      "Praveen is open for freelance web and mobile projects. Email him at praveenmanjunatha.online.in@gmail.com, call +91 8431912122, or open the dedicated Contact page to submit an inquiry directly.",
    action: { label: "Open Contact Page →", href: "/contact" },
  },
  {
    id: "interests",
    question: "Extra-curricular & soft skills",
    keywords: ["extra", "crypto", "stock", "invest", "market", "soft", "creativity", "time", "adaptability"],
    answer:
      "Outside development, Praveen is an active cryptocurrency and stock market investor experienced in technical analysis and risk management. His core soft skills include Creativity & Design Thinking, Time Management, and Adaptability.",
  },
];

export function matchBotAnswer(input: string): BotQA | null {
  const q = input.toLowerCase().trim();
  if (!q) return null;
  let best: BotQA | null = null;
  let bestScore = 0;
  for (const item of BOT_QA) {
    let score = 0;
    for (const kw of item.keywords) {
      if (q.includes(kw)) score += kw.includes(" ") ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore > 0 ? best : null;
}
