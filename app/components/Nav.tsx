"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Kolekcja",   href: "#kolekcja" },
  { label: "Dla teamów", href: "#zespoly" },
  { label: "Realizacje", href: "/realizacje" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* ── Fixed nav bar ──────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
        <div
          className="absolute inset-0 border-b"
          style={{
            background: "rgba(44,62,80,0.88)",
            backdropFilter: "blur(12px)",
            borderColor: "rgba(232,213,183,0.08)",
          }}
        />

        {/* Logo */}
        <Link
          href="/"
          onClick={close}
          className="relative font-display text-4xl tracking-[0.18em] transition-opacity hover:opacity-80"
          style={{ color: "#E8D5B7" }}
        >
          GPUMPKIN
        </Link>

        {/* Desktop links */}
        <ul className="relative hidden md:flex gap-10 list-none">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="text-[11px] tracking-[0.3em] uppercase font-medium transition-opacity hover:opacity-100"
                style={{ color: "rgba(232,213,183,0.62)" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="#zespoly"
          className="relative hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium px-5 py-2 transition-opacity hover:opacity-85"
          style={{ background: "#E8620A", color: "#E8D5B7" }}
        >
          Wycena
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(true)}
          className="relative md:hidden flex flex-col justify-center gap-[5px] w-10 h-10 -mr-2"
          aria-label="Otwórz menu"
          aria-expanded={open}
        >
          <span className="block h-px w-6" style={{ background: "#E8D5B7" }} />
          <span className="block h-px w-6" style={{ background: "#E8D5B7" }} />
          <span className="block h-px w-4" style={{ background: "#E8D5B7" }} />
        </button>
      </nav>

      {/* ── Mobile overlay ──────────────────────────────────────────────────── */}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex flex-col px-8 pt-6 pb-10"
          style={{ background: "#2C3E50" }}
        >
          {/* Header row */}
          <div className="flex items-center justify-between mb-16">
            <span
              className="font-display text-4xl tracking-[0.18em]"
              style={{ color: "#E8D5B7" }}
            >
              GPUMPKIN
            </span>
            <button
              onClick={close}
              className="w-10 h-10 flex items-center justify-center text-2xl leading-none"
              style={{ color: "rgba(232,213,183,0.60)" }}
              aria-label="Zamknij menu"
            >
              ✕
            </button>
          </div>

          {/* Big nav links */}
          <ul className="flex flex-col gap-3 list-none flex-1">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="block font-display leading-none transition-opacity hover:opacity-60"
                  style={{
                    fontSize: "clamp(2.8rem,11vw,4.5rem)",
                    color: "#E8D5B7",
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Bottom CTA */}
          <div>
            <div className="h-px mb-8" style={{ background: "rgba(232,213,183,0.12)" }} />
            <Link
              href="#zespoly"
              onClick={close}
              className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase font-medium px-7 py-3.5"
              style={{ background: "#E8620A", color: "#E8D5B7" }}
            >
              Zapytaj o wycenę →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
