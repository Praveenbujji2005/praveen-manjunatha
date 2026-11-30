"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ABOUT, SITE } from "@/data/site";
import { asset } from "@/lib/asset";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Sticky portrait bio, academic metrics, and technical/soft skills. */
export function About() {
  const root = useRef<HTMLElement>(null);
  const scan = useRef<HTMLDivElement>(null);

  useScene(root, { label: "About", count: 8, layers: 32 });

  useEffect(() => {
    if (!scan.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = gsap.fromTo(
      scan.current,
      { top: "0%" },
      { top: "100%", duration: 3.4, ease: "power1.inOut", repeat: -1, yoyo: true }
    );
    return () => { t.kill(); };
  }, []);

  return (
    <section className="about" id="about" ref={root} data-scene="" aria-label="About">
      <div className="ab-side">
        <p className="mono-label" data-b="type" data-label="Label"><T s="About" /></p>
        <div className="ab-photo" data-b="scan" data-label="Image · 3:4">
          {/* eslint-disable-next-line @next/next/no-img-element -- portrait image */}
          <img src={asset(SITE.portrait)} alt="Praveen Manjunatha Patel" />
          <div className="ab-scan" ref={scan} aria-hidden="true" />
          <span className="ab-tag">Bengaluru · IN</span>
        </div>
      </div>

      <div>
        <p className="ab-lead" data-b="fade" data-label="Bio">{ABOUT.lead}</p>

        <div className="ab-facts" data-b="fade" data-label="Facts">
          {ABOUT.facts.map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>

        <div className="ab-tl">
          <p className="mono-label" data-b="type" data-label="Label"><T s="Technical & soft skills" /></p>
          <ul className="ab-tools" data-b="fade" data-label="Skills">
            {ABOUT.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
