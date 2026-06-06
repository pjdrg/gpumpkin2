"use client";

import { useState } from "react";
import Link from "next/link";

// ── Types & Data ──────────────────────────────────────────────────────────────

type Category = "all" | "vest" | "longsleeve";

interface Realization {
  id: string;
  team: string;
  slug: string;
  type: "vest" | "longsleeve";
  primary: string;
  secondary: string;
  year: number;
  location: string;
  qty: number;
}

const DATA: Realization[] = [
  { id: "v1", team: "YACHT CLUB GDYNIA",  slug: "YCG", type: "vest",       primary: "#FBD402", secondary: "#111111", year: 2025, location: "Gdynia",  qty: 12 },
  { id: "v2", team: "STOCZNIA GDYNIA SC", slug: "SGS", type: "vest",       primary: "#C0392B", secondary: "#F5F5F5", year: 2025, location: "Gdynia",  qty: 8  },
  { id: "v3", team: "AZS TRÓJMIEJSKI",    slug: "AZS", type: "vest",       primary: "#1B3A7A", secondary: "#E8D5B7", year: 2024, location: "Gdańsk",  qty: 15 },
  { id: "v4", team: "NEPTUN GDAŃSK",      slug: "NEP", type: "vest",       primary: "#0D6B2E", secondary: "#E8D5B7", year: 2024, location: "Gdańsk",  qty: 10 },
  { id: "v5", team: "POLSAT SAIL TEAM",   slug: "PST", type: "vest",       primary: "#E8620A", secondary: "#111111", year: 2024, location: "Gdynia",  qty: 20 },
  { id: "v6", team: "KLUB MORSKI SOPOT",  slug: "KMS", type: "vest",       primary: "#111111", secondary: "#FBD402", year: 2023, location: "Sopot",   qty: 7  },
  { id: "l1", team: "OFFSHORE TEAM PL",   slug: "OTP", type: "longsleeve", primary: "#1B3A7A", secondary: "#E8D5B7", year: 2025, location: "Gdynia",  qty: 18 },
  { id: "l2", team: "BAŁTYK SAIL CUP",   slug: "BSC", type: "longsleeve", primary: "#111111", secondary: "#E8620A", year: 2025, location: "Gdańsk",  qty: 25 },
  { id: "l3", team: "MARINA YACHT CLUB",  slug: "MYC", type: "longsleeve", primary: "#FBD402", secondary: "#1B3A7A", year: 2024, location: "Gdynia",  qty: 9  },
  { id: "l4", team: "AKADEMIA ŻEGLARSTWA",slug: "AŻ",  type: "longsleeve", primary: "#C0392B", secondary: "#F5F5F5", year: 2024, location: "Sopot",   qty: 14 },
  { id: "l5", team: "REGATTA NORTH SEA",  slug: "RNS", type: "longsleeve", primary: "#2C3E50", secondary: "#E8D5B7", year: 2023, location: "Gdańsk",  qty: 11 },
  { id: "l6", team: "WIND RIDERS TEAM",   slug: "WRT", type: "longsleeve", primary: "#1A6B3A", secondary: "#E8D5B7", year: 2023, location: "Gdynia",  qty: 16 },
];

const TOTAL_QTY = DATA.reduce((sum, r) => sum + r.qty, 0);
const CUT_MD = "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)";

// ── Page ───────────────────────────────────────────────────────────────────────

export default function Realizacje() {
  const [filter, setFilter] = useState<Category>("all");

  const filtered = filter === "all" ? DATA : DATA.filter((r) => r.type === filter);

  const counts: Record<Category, number> = {
    all:         DATA.length,
    vest:        DATA.filter((r) => r.type === "vest").length,
    longsleeve:  DATA.filter((r) => r.type === "longsleeve").length,
  };

  return (
    <main style={{ background: "#E8D5B7" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 border-b"
        style={{ background: "#2C3E50", borderColor: "rgba(232,213,183,0.08)" }}>
        <Link href="/"
          className="font-display text-3xl tracking-[0.18em] transition-opacity hover:opacity-80"
          style={{ color: "#E8D5B7" }}>
          GPUMPKIN
        </Link>
        <Link href="/"
          className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium transition-opacity hover:opacity-80"
          style={{ color: "rgba(232,213,183,0.55)" }}>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M14 5H1M5 2L1 5l4 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Powrót
        </Link>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="px-8 md:px-20 pt-20 pb-16" style={{ background: "#2C3E50" }}>
        <div className="max-w-7xl mx-auto">

          {/* GPS tag */}
          <p className="text-[10px] tracking-[0.4em] uppercase mb-6"
            style={{ color: "rgba(232,213,183,0.40)" }}>
            54°31′N · 18°33′E — Port Gdynia
          </p>

          <h1 className="font-display leading-none mb-10 text-[clamp(5rem,14vw,13rem)]"
            style={{ color: "#E8D5B7" }}>
            REALIZACJE
          </h1>

          {/* Stats row */}
          <div className="flex flex-wrap gap-12 pt-6 border-t"
            style={{ borderColor: "rgba(232,213,183,0.10)" }}>
            {[
              { num: String(DATA.length), label: "Projektów" },
              { num: `${TOTAL_QTY}+`,    label: "Sztuk" },
              { num: "2",                label: "Kategorie" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-5xl" style={{ color: "#E8620A" }}>{s.num}</p>
                <p className="text-[11px] tracking-[0.3em] uppercase mt-1"
                  style={{ color: "rgba(232,213,183,0.40)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave top */}
      <div className="overflow-hidden" style={{ background: "#2C3E50" }}>
        <svg viewBox="0 0 1440 48" className="w-full block" preserveAspectRatio="none">
          <path d="M0 24 C360 48 1080 0 1440 24 L1440 48 L0 48 Z" fill="#E8D5B7"/>
        </svg>
      </div>

      {/* ── FILTER + GRID ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-16 pt-16 pb-24">
        <div className="max-w-7xl mx-auto">

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2 mb-12">
            {(["all", "vest", "longsleeve"] as Category[]).map((cat) => {
              const isActive = filter === cat;
              const label = cat === "all" ? "Wszystkie" : cat === "vest" ? "Vesty" : "Longsleeve";
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className="px-6 py-2.5 text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-200 border"
                  style={{
                    background:  isActive ? "#2C3E50" : "transparent",
                    color:       isActive ? "#E8D5B7" : "#2C3E50",
                    borderColor: "#2C3E50",
                  }}
                >
                  {label}
                  <span className="ml-2 font-normal" style={{ opacity: 0.55 }}>
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((r) => (
              <div
                key={r.id}
                className="relative overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                style={{ clipPath: CUT_MD }}
              >
                {/* Color composition */}
                <div className="relative h-52">
                  <div className="absolute inset-0" style={{ background: r.primary }} />
                  <div className="absolute inset-0" style={{
                    background: r.secondary,
                    clipPath: "polygon(100% 42%, 100% 100%, 0% 100%)",
                  }} />

                  {/* Team slug watermark */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="font-display text-7xl select-none"
                      style={{ color: "rgba(255,255,255,0.11)", mixBlendMode: "overlay" }}
                    >
                      {r.slug}
                    </span>
                  </div>

                  {/* Type badge */}
                  <div
                    className="absolute top-4 left-4 px-2 py-1"
                    style={{ background: "rgba(0,0,0,0.32)", backdropFilter: "blur(4px)" }}
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase"
                      style={{ color: "rgba(255,255,255,0.88)" }}>
                      {r.type}
                    </span>
                  </div>

                  {/* Year */}
                  <div className="absolute top-4 right-8">
                    <span className="text-[10px] tracking-widest"
                      style={{ color: "rgba(255,255,255,0.58)" }}>
                      {r.year}
                    </span>
                  </div>

                  {/* Color chips */}
                  <div className="absolute bottom-4 left-4 flex gap-1.5">
                    {[r.primary, r.secondary].map((c) => (
                      <div key={c} className="w-3.5 h-3.5 rounded-full border"
                        style={{ background: c, borderColor: "rgba(255,255,255,0.25)" }} />
                    ))}
                  </div>
                </div>

                {/* Info bar */}
                <div className="px-5 py-4" style={{ background: "#2C3E50" }}>
                  <p className="font-display text-2xl leading-tight" style={{ color: "#E8D5B7" }}>
                    {r.team}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] tracking-widest uppercase"
                      style={{ color: "rgba(232,213,183,0.40)" }}>
                      {r.location}
                    </span>
                    <span className="font-display text-sm" style={{ color: "#E8620A" }}>
                      {r.qty} SZT.
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="font-display text-4xl" style={{ color: "rgba(44,62,80,0.25)" }}>
                BRAK REALIZACJI
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        className="px-8 md:px-20 py-12 border-t"
        style={{ background: "#1a252f", borderColor: "rgba(232,213,183,0.08)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <span className="font-display text-2xl tracking-[0.18em]" style={{ color: "#E8D5B7" }}>
            GPUMPKIN
          </span>
          <Link href="/"
            className="text-[11px] tracking-[0.25em] uppercase transition-opacity hover:opacity-100"
            style={{ color: "rgba(232,213,183,0.42)" }}>
            ← Powrót do strony głównej
          </Link>
          <p className="text-[11px]" style={{ color: "rgba(232,213,183,0.28)" }}>© 2026 GPUMPKIN</p>
        </div>
      </footer>

    </main>
  );
}
