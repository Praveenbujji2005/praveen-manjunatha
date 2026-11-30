"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { SITE } from "@/data/site";
import { asset } from "@/lib/asset";
import { buildScene, prepare } from "@/lib/build";
import { T } from "@/components/T";
import { ThemeToggle } from "@/components/ThemeProvider";
import { MobileMenu } from "@/components/MobileMenu";

/** a long name shrinks to fit its column instead of running into the portrait (any name, any length) */
function fitName(root: HTMLElement | null) {
  if (!root) return;
  const name = root.querySelector<HTMLElement>(".name"), copy = root.querySelector<HTMLElement>(".copy");
  if (!name || !copy) return;
  name.style.fontSize = "";
  const widest = Math.max(...[...name.children].map((s) => (s as HTMLElement).scrollWidth));
  if (widest > copy.clientWidth) name.style.fontSize = `${(parseFloat(getComputedStyle(name).fontSize) * copy.clientWidth) / widest}px`;
}

/** the hero's layers, as the Layers panel lists them (icon, name) — the sections below link to themselves */
const LAYERS: [string, string][] = [["T", "Hello"], ["T", "Name · H1"], ["T", "Role"], ["¶", "Intro"], ["▭", "Buttons"], ["▣", "Portrait"], ["#", "Numbers"]];
const SECTIONS: [string, string][] = [["Stack", "#clients"], ["Work", "#work"], ["Credentials", "#recognition"], ["Process", "#process"], ["About", "#about"], ["Highlights", "#quotes"], ["Contact", "/contact"]];

/**
 * The hero, laid out like a design tool with the file open: a Layers panel, the artboard with rulers, and an
 * Inspector with the numbers. When the page opens a crowd of agent cursors builds the artboard live:
 *   1. the agents gather in a cluster while the page is scanned
 *   2. blueprint guides and crosshairs draw; every element gets a dashed skeleton with its size
 *   3. the agents fill the skeletons: they type the text, scan the portrait in, count the numbers, list the layers
 *   4. the scaffolding falls away and the agents leave; the status pill says how long it took
 * Every element says how it is built with data-b (type · fade · scan · count) and what it is with data-label.
 * Positions are measured from the real layout, so the same build works at any size. Replay runs it again.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false); // the parts stay hidden until the build has hidden them itself
  const [size, setSize] = useState({ w: 0, h: 0 });

  // the Inspector shows the artboard's real size, live
  useEffect(() => {
    const b = board.current;
    if (!b) return;
    const ro = new ResizeObserver(([e]) => {
      if (!root.current) return;
      setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) });
      fitName(root.current);
    });
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: gsap.Context | null = null, killed = false, layer: HTMLElement | null = null;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { queueMicrotask(() => { setReady(true); setDone(true); }); return; }
    document.fonts.ready.then(() => {
      if (killed || !root.current) return;
      fitName(el);
      ctx = gsap.context(() => {
        prepare(el);
        setReady(true);
        gsap.fromTo(".bg-grid", { opacity: 0 }, { opacity: 1, duration: 1.2, delay: 0.2 });
        const b = buildScene(el, { agents: [...el.querySelectorAll<HTMLElement>(".agent")], cluster: true, status: el.querySelector<HTMLElement>(".status"), layers: SITE.layers, every: 0.05, fillEvery: 0.11, onDone: () => setDone(true) });
        layer = b.layer;
      }, el);
    });
    return () => { killed = true; ctx?.revert(); layer?.remove(); };
  }, [run]);

  return (
    <section className={`hero${ready ? "" : " pre"}${done ? " is-done" : ""}`} ref={root} data-scene="" aria-label={`${SITE.name.join(" ")}, ${SITE.role}`}>
      {/* the toolbar */}
      <header className="nav">
        <a className="logo" href="#" data-o="5" data-b="type" data-label="Logo"><T s={SITE.logo} /></a>
        <span className="file" data-o="6" data-b="type" data-label="File"><T s={SITE.file} /></span>
        <nav className="links" data-o="7" data-b="fade" data-label="Nav · 4 links">{SITE.nav.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}</nav>
        <div className="nav-actions" data-o="8" data-b="fade" data-label="Actions">
          <ThemeToggle />
          <Link className="talk" href="/contact">{SITE.talk} <span aria-hidden="true">↗</span></Link>
          <MobileMenu cta={{ label: SITE.talk, href: "/contact" }} />
        </div>
      </header>

      {/* the Layers panel */}
      <aside className="panel layers" aria-label="Layers">
        <p className="pn-h"><span>Layers</span><span>{LAYERS.length + SECTIONS.length + 1}</span></p>
        <ul>
          <li className="ly frame" data-o="15" data-b="fade" data-label="Layer"><i>#</i>Hero<em>{size.w}×{size.h}</em></li>
          {LAYERS.map(([ic, n], k) => <li className={`ly sub${k === 1 ? " on" : ""}`} key={n} data-o="15" data-b="fade" data-label="Layer"><i>{ic}</i>{n}</li>)}
          {SECTIONS.map(([n, h]) => <li className="ly frame shut" key={n} data-o="16" data-b="fade" data-label="Layer">{h ? <Link href={h}><i>#</i>{n}</Link> : <span><i>#</i>{n}</span>}</li>)}
        </ul>
      </aside>

      {/* the canvas: rulers and the artboard */}
      <div className="stage">
        <div className="ruler rx" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <span key={i} style={{ left: i * 100 }}>{i * 100}</span>)}</div>
        <div className="ruler ry" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} style={{ top: i * 100 }}>{i * 100}</span>)}</div>
        <div className="board" ref={board}>
          <span className="board-tag" aria-hidden="true">Hero — <span className="on-d">Desktop</span><span className="on-m">Mobile</span></span>
          <div className="bg-grid" aria-hidden="true" />
          <div className="portrait" data-o="3" data-b="scan" data-label="Image · 3:4">
            {/* eslint-disable-next-line @next/next/no-img-element -- a cut-out PNG, shown as is */}
            {SITE.portrait ? <img src={asset(SITE.portrait)} alt={SITE.name.join(" ")} /> : <Silhouette />}
          </div>
          <div className="copy">
            <p className="hello" data-o="4" data-b="type" data-label="Text"><T s={SITE.hello} /></p>
            <h1 className="name">
              <span className="n1" data-o="1" data-b="type" data-label="H1"><T s={SITE.name[0]} /></span>
              <span className="n2" data-o="2" data-b="type" data-label="H1"><T s={SITE.name[1]} /></span>
            </h1>
            <p className="role" data-o="9" data-b="type" data-label="Label"><T s={SITE.role} /></p>
            <p className="intro" data-o="10" data-b="fade" data-label="Paragraph">{SITE.intro}</p>
            <div className="ctas" data-o="11" data-b="fade" data-label="Buttons">
              <Link className="btn" href={SITE.primary.href}>{SITE.primary.label} <span aria-hidden="true">→</span></Link>
              <Link className="link" href={SITE.secondary.href}>{SITE.secondary.label}</Link>
            </div>
          </div>
        </div>
      </div>

      {/* the Inspector */}
      <aside className="panel inspect" aria-label="Inspector">
        <p className="pn-h"><span>Inspector</span><span>Design</span></p>
        <div className="grp frame-grp" data-o="13" data-b="fade" data-label="Frame">
          <p className="g-h">Frame</p>
          <div className="fields"><span><i>W</i>{size.w}</span><span><i>H</i>{size.h}</span><span><i>X</i>0</span><span><i>Y</i>0</span></div>
          <p className="fill"><b />#050505<em>100%</em></p>
        </div>
        <div className="grp">
          <p className="g-h">Numbers</p>
          <ul className="stats">
            {SITE.stats.map((s) => (
              <li key={s.label} data-o="12" data-b="count" data-label="Stat">
                <b data-n={s.value} data-suffix={s.suffix} data-pad={s.pad ? "2" : ""}>{s.pad ? String(s.value).padStart(2, "0") : s.value}{s.suffix}</b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grp">
          <p className="g-h">Status</p>
          <span className="avail" data-o="14" data-b="fade" data-label="Badge"><i />{SITE.available}</span>
        </div>
      </aside>

      <footer className="foot">
        <span className="coords" data-o="17" data-b="type" data-label="Meta"><T s={SITE.coords} /></span>
        <a className="scroll" href="#clients" data-o="18" data-b="fade" data-label="Hint">Scroll ↓</a>
        <span className="ver" data-o="19" data-b="type" data-label="Meta"><T s={`100% · ${SITE.version}`} /></span>
      </footer>

      {/* the agents and their status */}
      <div className="agents" aria-hidden="true">
        {Array.from({ length: SITE.agents }, (_, i) => (
          <div className={`agent${i % 3 === 2 ? " inv" : ""}`} key={i}>
            <span className="ripple" />
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z" /></svg>
            {i % 2 === 0 && <span className="tag">agent·{String(i + 1).padStart(2, "0")}</span>}
          </div>
        ))}
      </div>
      <div className="status" aria-live="polite"><i /><span className="st-text">Scanning page…</span><span className="st-bar"><b /></span></div>

      <button type="button" className={`replay${done ? " on" : ""}`} onClick={() => { setDone(false); setRun((r) => r + 1); }}>
        <span aria-hidden="true">↺</span> Replay the build
      </button>
    </section>
  );
}

/** a drawn stand-in for the portrait until SITE.portrait points at a real cut-out */
function Silhouette() {
  return (
    <svg className="silhouette" viewBox="0 0 300 400" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Portrait placeholder">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a3a" /><stop offset="1" stopColor="#0c0c0c" /></linearGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M150 52c32 0 54 25 54 60 0 26-10 47-25 58l-2 18c40 9 78 28 92 64 8 22 12 70 13 148H18c1-78 5-126 13-148 14-36 52-55 92-64l-2-18c-15-11-25-32-25-58 0-35 22-60 54-60z" fill="url(#sg)" />
      <path d="M150 52c32 0 54 25 54 60 0 26-10 47-25 58l-2 18c40 9 78 28 92 64 8 22 12 70 13 148H18c1-78 5-126 13-148 14-36 52-55 92-64l-2-18c-15-11-25-32-25-58 0-35 22-60 54-60z" fill="none" stroke="url(#rim)" strokeWidth="1.5" />
    </svg>
  );
}
