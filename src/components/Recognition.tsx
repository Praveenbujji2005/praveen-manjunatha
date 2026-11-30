"use client";

import { useRef } from "react";
import { AWARDS } from "@/data/site";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Certifications and academic history built live on scroll. */
export function Recognition() {
  const root = useRef<HTMLElement>(null);
  useScene(root, { label: "Credentials", count: 8, layers: 36 });

  return (
    <section className="recog" id="recognition" ref={root} data-scene="" aria-label="Certifications and education">
      <div>
        <p className="mono-label" data-b="type" data-label="Label"><T s="Certifications & Education" /></p>
        <h2 className="rc-title">
          <span className="rc-t1" data-b="type" data-label="H2"><T s={AWARDS.title[0]} /></span>
          <span className="rc-t2" data-b="stroke" data-label="H2">{AWARDS.title[1]}</span>
        </h2>
        <p className="rc-line-text" data-b="fade" data-label="Paragraph">{AWARDS.line}</p>
        <div className="rc-num" data-b="count" data-label="Stat">
          <b data-n={AWARDS.total} data-pad="2">{String(AWARDS.total).padStart(2, "0")}</b>
          <span>Verified milestones</span>
        </div>
      </div>

      <ul className="rc-list">
        {AWARDS.list.map((item) => (
          <li className="rc-row" key={item.award} data-b="fade" data-label="Credential">
            <span className="rc-line" data-b="line" />
            <span className="rc-year">{item.year}</span>
            <span className="rc-award">{item.award}</span>
            <span className="rc-proj">{item.project} <i>↗</i></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
