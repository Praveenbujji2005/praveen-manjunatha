"use client";

import { useRef } from "react";
import { STEPS } from "@/data/site";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Responsive vertical process grid (no horizontal scrolling). */
export function Process() {
  const root = useRef<HTMLElement>(null);
  useScene(root, { label: "Process", count: 8, layers: 28 });

  return (
    <section className="process" id="process" ref={root} data-scene="" aria-label="Process">
      <div className="pr-head">
        <p className="mono-label" data-b="type" data-label="Label"><T s="How I build" /></p>
        <h2 className="sec-title">
          <span className="st-a" data-b="type" data-label="H2"><T s="The " /></span>
          <span className="st-b" data-b="stroke" data-label="H2">process.</span>
        </h2>
      </div>

      <div className="pr-grid">
        {STEPS.map((s) => (
          <article className="pr-card" key={s.n} data-b="fade" data-label={`Step · ${s.title}`}>
            <span className="pr-n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="pr-out">{s.out}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
