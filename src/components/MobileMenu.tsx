"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeProvider";

/** Mobile-only navigation trigger and architectural slide-down drawer shared by Hero and /contact toolbars. */
export function MobileMenu({
  cta,
  includeHome = false,
}: {
  cta: { label: string; href: string };
  includeHome?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (innerWidth > 900) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [open]);

  const items = includeHome ? [{ label: "Home", href: "/" }, ...SITE.nav] : SITE.nav;

  return (
    <>
      <button
        type="button"
        className="nav-menu-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      {open && (
        <div className="mob-backdrop" onClick={() => setOpen(false)}>
          <nav
            className="mob-drawer"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mob-drawer-links">
              {items.map((item, idx) => (
                <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>
                  <span className="mob-idx">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="mob-lbl">{item.label}</span>
                  <span className="mob-arr" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <div className="mob-drawer-actions">
              <ThemeToggle />
              <Link className="talk" href={cta.href} onClick={() => setOpen(false)}>
                {cta.label} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
