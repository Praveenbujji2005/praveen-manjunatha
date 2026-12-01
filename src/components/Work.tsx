"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FILTERS, WORK, type WorkItem } from "@/data/site";
import { asset } from "@/lib/asset";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Selected work grid with live filter pills and direct redirect links for deployed freelance sites. */
export function Work() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState("All");

  useScene(root, { label: "Work", count: 10, layers: 42 });

  const items = filter === "All" ? WORK : WORK.filter((w) => w.tags.includes(filter));

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  const countFor = (f: string) => (f === "All" ? WORK.length : WORK.filter((w) => w.tags.includes(f)).length);

  return (
    <section className="work" id="work" ref={root} data-scene="" aria-label="Selected work">
      <header className="wk-head">
        <p className="mono-label" data-b="type" data-label="Label"><T s="Selected work" /></p>
        <h2 className="sec-title">
          <span className="st-a" data-b="type" data-label="H2"><T s="Apps & " /></span>
          <span className="st-b" data-b="stroke" data-label="H2">builds.</span>
        </h2>
        <div className="filters" role="tablist" aria-label="Filter projects" data-b="fade" data-label="Filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <sup>{countFor(f)}</sup>
            </button>
          ))}
        </div>
      </header>

      <div className="wk-grid">
        {items.map((w, i) => (
          <WorkCard key={w.id} item={w} index={i} wide={items.length === 1} />
        ))}
      </div>
    </section>
  );
}

function WorkCard({ item, index, wide }: { item: WorkItem; index: number; wide: boolean }) {
  const inner = (
    <>
      <div className={`wk-media${item.url ? " is-link" : ""}`} data-b="fade" data-label={`Project · ${item.name}`}>
        <div className="wk-frame">
          {item.img ? (
            // eslint-disable-next-line @next/next/no-img-element -- project cover
            <img src={asset(item.img)} alt={item.name} />
          ) : (
            <div className="wk-stand">
              <span className="ws-meta">{item.kind} · {item.year}</span>
              <span className="ws-big">{item.name}</span>
              <span className="ws-what">{item.role}</span>
            </div>
          )}
        </div>
      </div>

      <div className="wk-cap">
        <span className="wk-n">{String(index + 1).padStart(2, "0")}</span>
        <h3>{item.name}</h3>
        <span className="wk-meta">{item.role} · {item.year}</span>
        <p>{item.what}</p>
      </div>
    </>
  );

  return (
    <article className={`wk-card${wide ? " wide" : ""}`}>
      {item.url ? (
        <a
          className="wk-card-link"
          href={item.url}
          rel="noopener noreferrer"
          aria-label={`${item.name} — ${item.what} (${item.url})`}
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </article>
  );
}
