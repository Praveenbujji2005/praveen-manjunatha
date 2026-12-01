"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CONTACT, SITE } from "@/data/site";
import { buildScene, prepare } from "@/lib/build";
import { T } from "@/components/T";
import { ThemeToggle } from "@/components/ThemeProvider";
import { MobileMenu } from "@/components/MobileMenu";

type SubmittedBrief = {
  id: string;
  name: string;
  email: string;
  scopes: string[];
  timeline: string;
  message: string;
};

/**
 * Dedicated Contact page styled like an open design-tool artboard with an Inspector-style interactive brief form.
 */
export function ContactPageClient() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<"email" | "phone" | "brief" | null>(null);
  const [time, setTime] = useState("");

  const [scopes, setScopes] = useState<string[]>(["React Web App"]);
  const [timeline, setTimeline] = useState<string>(CONTACT.timelines[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<SubmittedBrief | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: gsap.Context | null = null;
    let killed = false;
    let layer: HTMLElement | null = null;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setReady(true));
      return;
    }
    document.fonts.ready.then(() => {
      if (killed || !root.current) return;
      ctx = gsap.context(() => {
        prepare(el);
        setReady(true);
        const b = buildScene(el, {
          count: 10,
          status: el.querySelector<HTMLElement>(".sec-status"),
          label: "Contact",
          layers: 34,
          every: 0.025,
          fillEvery: 0.045,
        });
        layer = b.layer;
      }, el);
    });
    return () => {
      killed = true;
      ctx?.revert();
      layer?.remove();
    };
  }, []);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: CONTACT.zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const copy = async (value: string, kind: "email" | "phone" | "brief") => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(kind);
    setTimeout(() => setCopied((c) => (c === kind ? null : c)), 2000);
  };

  const toggleScope = (item: string) => {
    setScopes((prev) =>
      prev.includes(item) ? (prev.length > 1 ? prev.filter((s) => s !== item) : prev) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();
    if (!n) {
      setError("Please enter your name.");
      return;
    }
    if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!msg) {
      setError("Please share a short project brief or message.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: n, email: em, scopes, timeline, message: msg }),
      });
      const data = (await res.json()) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok || !data.ok || !data.id) {
        setError(data.error ?? "Unable to submit inquiry right now. Please try again.");
        return;
      }
      setSent({ id: data.id, name: n, email: em, scopes, timeline, message: msg });
    } catch {
      setError("Network error while sending inquiry. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setScopes(["React Web App"]);
    setTimeline(CONTACT.timelines[0]);
    setError("");
    setSent(null);
  };

  const briefSummary = sent
    ? `Name: ${sent.name}\nEmail: ${sent.email}\nScope: ${sent.scopes.join(", ")}\nTimeline: ${sent.timeline}\n\n${sent.message}`
    : "";

  const mailtoHref = sent
    ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Project Inquiry from ${sent.name} (${sent.scopes.join(", ")})`)}&body=${encodeURIComponent(briefSummary)}`
    : `mailto:${CONTACT.email}`;

  return (
    <div className={`ct-shell${ready ? "" : " pre"}`} ref={root} data-scene="">
      <header className="nav">
        <Link className="logo" href="/" data-b="type" data-label="Logo">
          <T s={SITE.logo} />
        </Link>
        <span className="file" data-b="type" data-label="File">
          <T s="praveen-manjunatha-patel / contact-2026" />
        </span>
        <nav className="links" aria-label="Primary" data-b="fade" data-label="Nav · 5 links">
          <Link href="/">Home</Link>
          {SITE.nav.map((item) => (
            <Link key={item.label} href={item.href} aria-current={item.href === "/contact" ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions" data-b="fade" data-label="Actions">
          <ThemeToggle />
          <Link className="talk" href="/">
            Portfolio <span aria-hidden="true">↗</span>
          </Link>
          <MobileMenu cta={{ label: "Portfolio", href: "/" }} includeHome />
        </div>
      </header>

      <main className="ct-page">
        <div className="ct-grid">
          <section className="ct-info" aria-label="Contact details">
            <p className="mono-label" data-b="type" data-label="Label">
              <T s="Dedicated contact" />
            </p>
            <h1 className="ct-big ct-page-h1">
              {CONTACT.big.map((line) => (
                <span className="ct-line" key={line}>
                  <span className="out" aria-hidden="true">{line}</span>
                  <span className="fill" data-b="stroke" data-label="H1">{line}</span>
                </span>
              ))}
            </h1>
            <p className="ct-lead" data-b="fade" data-label="Intro">
              Freelance web &amp; app developer pursuing an MCA in AI &amp; ML at Jain Online. Available for React web
              applications, Flutter mobile apps, and Figma-to-production builds.
            </p>

            <div className="ct-status-row" data-b="fade" data-label="Status">
              <span className="avail"><i />{SITE.available}</span>
              <p className="ct-time">
                <i />Bengaluru · <span>{time || "--:--:--"}</span>
              </p>
            </div>

            <div className="ct-cards">
              <div className="ct-card" data-b="fade" data-label="Email">
                <span className="mono-label">Direct email</span>
                <a className="ct-card-val" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <div className="ct-card-btns">
                  <button type="button" className="ct-copy" onClick={() => copy(CONTACT.email, "email")}>
                    {copied === "email" ? "Copied ✓" : "Copy email"}
                  </button>
                  <a className="ct-copy" href={`mailto:${CONTACT.email}`}>
                    Open mail ↗
                  </a>
                </div>
              </div>

              <div className="ct-card" data-b="fade" data-label="Phone">
                <span className="mono-label">Phone / WhatsApp</span>
                <a className="ct-card-val" href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>{CONTACT.phone}</a>
                <div className="ct-card-btns">
                  <button type="button" className="ct-copy" onClick={() => copy(CONTACT.phone, "phone")}>
                    {copied === "phone" ? "Copied ✓" : "Copy phone"}
                  </button>
                  <a className="ct-copy" href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>
                    Call now ↗
                  </a>
                </div>
              </div>

              <div className="ct-card" data-b="fade" data-label="GitHub">
                <span className="mono-label">Code &amp; deployments</span>
                <a className="ct-card-val" href="https://github.com/PraveenBujji2005" target="_blank" rel="noopener noreferrer">
                  github.com/PraveenBujji2005
                </a>
                <div className="ct-card-btns">
                  <a className="ct-copy" href="https://github.com/PraveenBujji2005" target="_blank" rel="noopener noreferrer">
                    View GitHub ↗
                  </a>
                  <Link className="ct-copy" href="/#work">
                    See projects →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="ct-panel" aria-label="Project inquiry form" data-b="fade" data-label="Inquiry Form">
            <p className="pn-h">
              <span>Project Brief</span>
              <span>{sent ? "Ready" : "Draft"}</span>
            </p>

            {!sent ? (
              <form className="ct-form" onSubmit={handleSubmit} noValidate>
                <div className="ct-field">
                  <span className="g-h">What are we building?</span>
                  <div className="ct-pills" role="group" aria-label="Project scope">
                    {CONTACT.scopes.map((s) => {
                      const active = scopes.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          className={`ct-pill${active ? " on" : ""}`}
                          aria-pressed={active}
                          onClick={() => toggleScope(s)}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="ct-field">
                  <span className="g-h">Timeline</span>
                  <div className="ct-pills" role="group" aria-label="Project timeline">
                    {CONTACT.timelines.map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`ct-pill${timeline === t ? " on" : ""}`}
                        aria-pressed={timeline === t}
                        onClick={() => setTimeline(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ct-inputs-row">
                  <label className="ct-field" htmlFor="ct-name">
                    <span className="g-h">Your name</span>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex / Team name"
                      required
                    />
                  </label>

                  <label className="ct-field" htmlFor="ct-email">
                    <span className="g-h">Your email</span>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      required
                    />
                  </label>
                </div>

                <label className="ct-field" htmlFor="ct-msg">
                  <span className="g-h">Project details</span>
                  <textarea
                    id="ct-msg"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals for your React web app, Flutter app, or freelance project..."
                    required
                  />
                </label>

                {error && (
                  <p className="ct-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="ct-form-actions">
                  <button type="submit" className="btn" disabled={submitting}>
                    {submitting ? "Sending…" : <>Send inquiry <span aria-hidden="true">→</span></>}
                  </button>
                  <button type="button" className="ct-copy" onClick={resetForm} disabled={submitting}>
                    Clear
                  </button>
                </div>
              </form>
            ) : (
              <div className="ct-receipt" role="status" aria-live="polite">
                <p className="ct-receipt-badge">Successfully submitted ✓</p>
                <h2 className="ct-receipt-title">Thanks, {sent.name}.</h2>
                <p className="ct-receipt-note">
                  Successfully submitted! We&apos;ll get back to you in 24 to 48 working hours. Reference ID:{" "}
                  <strong>{sent.id}</strong>
                </p>

                <dl className="ct-receipt-meta">
                  <div>
                    <dt>From</dt>
                    <dd>{sent.email}</dd>
                  </div>
                  <div>
                    <dt>Scope</dt>
                    <dd>{sent.scopes.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt>Timeline</dt>
                    <dd>{sent.timeline}</dd>
                  </div>
                  <div>
                    <dt>Message</dt>
                    <dd>{sent.message}</dd>
                  </div>
                </dl>

                <div className="ct-form-actions">
                  <a className="btn" href={mailtoHref}>
                    Open in email app <span aria-hidden="true">↗</span>
                  </a>
                  <button type="button" className="ct-copy" onClick={() => copy(briefSummary, "brief")}>
                    {copied === "brief" ? "Copied ✓" : "Copy brief"}
                  </button>
                  <button type="button" className="ct-copy" onClick={resetForm}>
                    New inquiry
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        <footer className="ct-foot" data-b="fade" data-label="Footer">
          <span>© 2026 Praveen Manjunatha Patel</span>
          <nav aria-label="Footer links">
            {CONTACT.socials.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {label} ↗
              </a>
            ))}
            <Link href="/">Portfolio ↗</Link>
          </nav>
        </footer>
      </main>

      <div className="status sec-status" aria-live="polite">
        <i />
        <span className="st-text" />
        <span className="st-bar"><b /></span>
      </div>
    </div>
  );
}
