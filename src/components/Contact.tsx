"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONTACT } from "@/data/site";
import { useScene } from "@/lib/useScene";
import { T } from "@/components/T";

/** Contact section with copyable email & phone, live Bengaluru clock, and footer links. */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const [time, setTime] = useState("");

  useScene(root, { label: "Contact", count: 8, layers: 28 });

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

  const copy = async (value: string, kind: "email" | "phone") => {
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

  return (
    <footer className="contact" id="contact" ref={root} data-scene="" aria-label="Contact">
      <p className="mono-label" data-b="type" data-label="Label"><T s="Get in touch" /></p>

      <h2 className="ct-big">
        {CONTACT.big.map((line) => (
          <span className="ct-line" key={line}>
            <span className="out" aria-hidden="true">{line}</span>
            <span className="fill" data-b="stroke" data-label="Display">{line}</span>
          </span>
        ))}
      </h2>

      <div className="ct-cta">
        <Link className="btn" href="/contact" data-b="fade" data-label="Button">
          Open contact page <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="ct-row">
        <a className="ct-mail" href={`mailto:${CONTACT.email}`} data-b="fade" data-label="Email">
          {CONTACT.email}
        </a>
        <button type="button" className="ct-copy" onClick={() => copy(CONTACT.email, "email")} data-b="fade" data-label="Button">
          {copied === "email" ? "Copied ✓" : "Copy email"}
        </button>
        <a className="ct-copy" href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} data-b="fade" data-label="Phone">
          {CONTACT.phone}
        </a>
        <button type="button" className="ct-copy" onClick={() => copy(CONTACT.phone, "phone")} data-b="fade" data-label="Button">
          {copied === "phone" ? "Copied ✓" : "Copy phone"}
        </button>
        <p className="ct-time" data-b="fade" data-label="Clock">
          <i />Bengaluru · <span>{time || "--:--:--"}</span>
        </p>
      </div>

      <div className="ct-foot" data-b="fade" data-label="Footer">
        <span>© 2026 Praveen Manjunatha Patel</span>
        <nav aria-label="Social links">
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
          <a href="#">Top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
