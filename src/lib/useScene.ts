"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildScene, prepare } from "@/lib/build";

type SceneOpts = {
  label: string;
  count?: number;
  layers?: number;
  every?: number;
  fillEvery?: number;
};

/**
 * Triggers the agent-cursor blueprint build once when a section scrolls into view.
 * Falls back immediately when prefers-reduced-motion is enabled.
 */
export function useScene(ref: RefObject<HTMLElement | null>, opts: SceneOpts) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let built = false;
    let ctx: gsap.Context | null = null;
    let layer: HTMLElement | null = null;

    ctx = gsap.context(() => {
      prepare(el);
      ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (built) return;
          built = true;
          const st = document.querySelector<HTMLElement>(".sec-status");
          if (st) gsap.killTweensOf(st);
          const b = buildScene(el, {
            count: opts.count ?? 8,
            status: st,
            label: opts.label,
            layers: opts.layers,
            every: opts.every ?? 0.025,
            fillEvery: opts.fillEvery ?? 0.045,
          });
          layer = b.layer;
        },
      });
    }, el);

    return () => {
      ctx?.revert();
      layer?.remove();
    };
  }, [ref, opts.label, opts.count, opts.layers, opts.every, opts.fillEvery]);
}
