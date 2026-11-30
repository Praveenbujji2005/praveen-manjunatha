import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import { SITE } from "@/data/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BujjiBot } from "@/components/BujjiBot";
import "./globals.css";

/** Archivo at its condensed width for the big type, Geist for text, Geist Mono for the labels */
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: SITE.title,
    template: "%s | Praveen Manjunatha Patel",
  },
  description: SITE.description,
  keywords: [
    "Praveen Manjunatha Patel",
    "Praveen Manjunatha",
    "Freelance Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "Flutter",
    "Firebase",
    "Bengaluru",
  ],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};
export const viewport: Viewport = { themeColor: "#050505" };

const THEME_INIT = `try{var t=localStorage.getItem("crew-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <BujjiBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
