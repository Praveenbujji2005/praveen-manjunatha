import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Quotes } from "@/components/Quotes";
import { Contact } from "@/components/Contact";
import { Smooth, FixedNav } from "@/components/Smooth";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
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

/**
 * CREW — a portfolio whose sections build live via agent cursors as you scroll.
 * In order: the hero, stack strip, selected work, certifications & education, process, about, highlights, contact.
 * All content lives in src/data/site.ts.
 */
export default function Page() {
  return (
    <>
      <Smooth />
      <FixedNav />
      <main>
        <Hero />
        <Clients />
        <Work />
        <Recognition />
        <Process />
        <About />
        <Quotes />
      </main>
      <Contact />
      <div className="status sec-status" aria-live="polite"><i /><span className="st-text" /><span className="st-bar"><b /></span></div>
    </>
  );
}
