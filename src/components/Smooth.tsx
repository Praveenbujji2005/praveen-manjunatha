"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeProvider";

/** Smooth scrolling (Lenis) kept in step with ScrollTrigger; off for reduced motion. */
export function Smooth() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    // in-page links glide
    const go = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      if (href === "#" || (href === "/#" && location.pathname === "/")) {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.4 });
        return;
      }
      const id = href.startsWith("/#") ? (location.pathname === "/" ? href.slice(1) : "") : href;
      if (!id) return;
      const t = document.querySelector<HTMLElement>(id);
      if (!t) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: t.id === "process" ? 0 : -12, duration: 1.4 });
    };
    let active = true;
    document.addEventListener("click", go);
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => { active = false; document.removeEventListener("click", go); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}

/** A slim pill nav that appears once the hero has scrolled away on the home page. */
export function FixedNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(scrollY > innerHeight * 0.85);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const on = pathname === "/" && scrolled;

  return (
    <nav className={`pill-nav${on ? " on" : ""}`} aria-label="Sections" aria-hidden={!on}>
      <Link className="pn-logo" href="/" tabIndex={on ? 0 : -1}>{SITE.logo}</Link>
      {SITE.nav.map((l) => (
        <Link key={l.label} href={l.href} tabIndex={on ? 0 : -1}>{l.label}</Link>
      ))}
      <ThemeToggle compact tabIndex={on ? 0 : -1} />
      <Link className="pn-talk" href="/contact" tabIndex={on ? 0 : -1}>{SITE.talk} ↗</Link>
    </nav>
  );
}
