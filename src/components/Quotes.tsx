"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { QUOTES } from "@/data/site";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Interactive carousel of profile highlights, extra-curriculars, and mindset notes. */
export function Quotes() {
  const root = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [idx, setIdx] = useState(0);

  useScene(root, { label: "Highlights", count: 6, layers: 24 });

  const q = QUOTES[idx];
  const prev = () => setIdx((i) => (i - 1 + QUOTES.length) % QUOTES.length);
  const next = () => setIdx((i) => (i + 1) % QUOTES.length);

  useEffect(() => {
    if (!textRef.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = textRef.current.querySelectorAll(".qw");
    const t = gsap.fromTo(
      words,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.016, ease: "power3.out", overwrite: true }
    );
    return () => { t.kill(); };
  }, [idx]);

  return (
    <section className="quotes" id="quotes" ref={root} data-scene="" aria-label="Highlights">
      <p className="mono-label" data-b="type" data-label="Label"><T s="Profile & highlights" /></p>
      <p className="q-text" ref={textRef} data-b="fade" data-label="Highlight">
        {q.text.split(" ").map((w, i) => (
          <span className="qw" key={`${idx}-${i}`}>{w} </span>
        ))}
      </p>
      <div className="q-foot" data-b="fade" data-label="Footer">
        <div className="q-who">
          <b>{q.who}</b>
          <span>{q.role}</span>
        </div>
        <div className="q-nav">
          <span className="q-count">{String(idx + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}</span>
          <button type="button" onClick={prev} aria-label="Previous highlight">←</button>
          <button type="button" onClick={next} aria-label="Next highlight">→</button>
        </div>
      </div>
    </section>
  );
}
