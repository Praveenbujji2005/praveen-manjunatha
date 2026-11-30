"use client";

import { Fragment, useRef } from "react";
import { CLIENTS } from "@/data/site";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Infinite marquee strip of core technologies and tools. */
export function Clients() {
  const root = useRef<HTMLElement>(null);
  useScene(root, { label: "Stack", count: 6, layers: 18 });

  return (
    <section className="clients" id="clients" ref={root} data-scene="" aria-label="Core stack and tools">
      <p className="mono-label" data-b="type" data-label="Label"><T s="Core stack & tools" /></p>
      <div className="marquee" data-b="fade" data-label="Marquee">
        <div className="mq-track">
          <span>{CLIENTS.map((c) => <Fragment key={c}>{c}<i>◆</i></Fragment>)}</span>
          <span aria-hidden="true">{CLIENTS.map((c) => <Fragment key={c}>{c}<i>◆</i></Fragment>)}</span>
        </div>
      </div>
    </section>
  );
}
