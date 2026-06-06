import Link from "next/link";
import Nav from "./components/Nav";

// ── Data ──────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Kolekcja",   href: "#kolekcja" },
  { label: "Dla teamów", href: "#zespoly" },
  { label: "Realizacje", href: "/realizacje" },
];

const HERO_VARIANTS = [
  { id: 1, primary: "#1B3A7A", secondary: "#E8D5B7" },
  { id: 2, primary: "#111111", secondary: "#FBD402" },
  { id: 3, primary: "#E8620A", secondary: "#111111" },
];

const TICKER_ITEMS = [
  "GDYNIA", "SS25", "OFFSHORE RACING", "MADE FOR THE WATER",
  "TEAM KITS", "ŻEGLARSKA ODZIEŻ", "54°31′N",
  "GDYNIA", "SS25", "OFFSHORE RACING", "MADE FOR THE WATER",
  "TEAM KITS", "ŻEGLARSKA ODZIEŻ", "54°31′N",
];

const PRODUCTS = [
  { id: "v1", name: "OFFSHORE VEST 01", type: "Vest",       season: "SS25", primary: "#1B3A7A", secondary: "#E8D5B7" },
  { id: "v2", name: "RACING VEST PRO",  type: "Vest",       season: "SS25", primary: "#111111", secondary: "#FBD402" },
  { id: "v3", name: "ATLANTIC VEST",    type: "Vest",       season: "SS25", primary: "#C0392B", secondary: "#F5F5F5" },
  { id: "l1", name: "OFFSHORE LS 01",   type: "Longsleeve", season: "AW24", primary: "#1B3A7A", secondary: "#E8D5B7" },
  { id: "l2", name: "RACING LS PRO",    type: "Longsleeve", season: "AW24", primary: "#111111", secondary: "#E8D5B7" },
];

const REALIZACJE_PREVIEW = [
  { id: "r1", team: "YACHT CLUB GDYNIA", slug: "YCG", type: "vest",       primary: "#FBD402", secondary: "#111111", year: 2025, qty: 12 },
  { id: "r2", team: "OFFSHORE TEAM PL",  slug: "OTP", type: "longsleeve", primary: "#1B3A7A", secondary: "#E8D5B7", year: 2025, qty: 18 },
  { id: "r3", team: "BAŁTYK SAIL CUP",  slug: "BSC", type: "longsleeve", primary: "#111111", secondary: "#E8620A", year: 2025, qty: 25 },
];

const CUT_LG = "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)";
const CUT_MD = "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)";
const CUT_SM = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)";

// ── Page ───────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <Nav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden flex flex-col" style={{ background: "#2C3E50" }}>

        {/* Sky gradient */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(165deg, #1a252f 0%, #2C3E50 35%, #34495E 65%, #1a252f 100%)" }}
        />

        {/* Sailing scene SVG */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="moonlight" cx="78%" cy="12%" r="22%">
              <stop offset="0%"   stopColor="#E8D5B7" stopOpacity="0.10"/>
              <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="waterGlow" cx="70%" cy="85%" r="40%">
              <stop offset="0%"   stopColor="#34495E" stopOpacity="0.45"/>
              <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
            </radialGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#moonlight)"/>

          {/* Stars */}
          <circle cx="118"  cy="78"  r="1.0" fill="rgba(255,255,255,0.55)"/>
          <circle cx="278"  cy="50"  r="1.5" fill="rgba(255,255,255,0.45)"/>
          <circle cx="432"  cy="116" r="0.9" fill="rgba(255,255,255,0.50)"/>
          <circle cx="578"  cy="40"  r="1.2" fill="rgba(255,255,255,0.40)"/>
          <circle cx="718"  cy="86"  r="0.8" fill="rgba(255,255,255,0.45)"/>
          <circle cx="854"  cy="60"  r="1.1" fill="rgba(255,255,255,0.55)"/>
          <circle cx="942"  cy="146" r="0.7" fill="rgba(255,255,255,0.35)"/>
          <circle cx="1148" cy="50"  r="1.3" fill="rgba(255,255,255,0.50)"/>
          <circle cx="1282" cy="96"  r="0.9" fill="rgba(255,255,255,0.40)"/>
          <circle cx="1390" cy="66"  r="1.0" fill="rgba(255,255,255,0.45)"/>
          <circle cx="168"  cy="302" r="0.8" fill="rgba(255,255,255,0.28)"/>
          <circle cx="448"  cy="265" r="0.7" fill="rgba(255,255,255,0.30)"/>
          <circle cx="642"  cy="342" r="0.6" fill="rgba(255,255,255,0.24)"/>
          <circle cx="1188" cy="222" r="0.9" fill="rgba(255,255,255,0.32)"/>
          <circle cx="1352" cy="282" r="0.7" fill="rgba(255,255,255,0.27)"/>
          <circle cx="328"  cy="418" r="0.6" fill="rgba(255,255,255,0.20)"/>
          <circle cx="782"  cy="378" r="0.7" fill="rgba(255,255,255,0.22)"/>

          {/* Background boat (distance) */}
          <g opacity="0.18">
            <line x1="818" y1="564" x2="818" y2="372" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2"/>
            <polygon points="818,372 818,556 934,548" fill="rgba(255,255,255,0.5)"/>
            <polygon points="818,372 818,542 730,547" fill="rgba(255,255,255,0.35)"/>
          </g>

          {/* Main boat — rigging */}
          <line x1="1050" y1="140" x2="984"  y2="695" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8"/>
          <line x1="1050" y1="140" x2="1116" y2="695" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8"/>
          <line x1="1050" y1="140" x2="911"  y2="663" stroke="rgba(255,255,255,0.09)" strokeWidth="0.9"/>

          {/* Jib */}
          <polygon points="1050,140 911,663 1050,657" fill="rgba(255,255,255,0.04)"/>

          {/* Mainsail */}
          <polygon points="1050,140 1050,684 1292,675" fill="rgba(255,255,255,0.06)"/>

          {/* Boom */}
          <line x1="1050" y1="684" x2="1292" y2="675" stroke="rgba(255,255,255,0.13)" strokeWidth="1.5"/>

          {/* Mast */}
          <line x1="1050" y1="700" x2="1050" y2="140" stroke="rgba(255,255,255,0.18)" strokeWidth="2"/>

          {/* Hull */}
          <path d="M 893,700 Q 1000,718 1155,715 Q 1265,712 1318,700 L 1302,730 Q 1200,746 1060,748 Q 910,745 888,732 Z" fill="rgba(255,255,255,0.07)"/>

          {/* Horizon */}
          <line x1="0" y1="700" x2="1440" y2="700" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>

          {/* Water ripples */}
          <line x1="100" y1="714" x2="380" y2="714" stroke="rgba(255,255,255,0.040)" strokeWidth="0.8"/>
          <line x1="250" y1="726" x2="580" y2="726" stroke="rgba(255,255,255,0.030)" strokeWidth="0.8"/>
          <line x1="400" y1="718" x2="700" y2="718" stroke="rgba(255,255,255,0.035)" strokeWidth="0.8"/>
          <line x1="50"  y1="738" x2="340" y2="738" stroke="rgba(255,255,255,0.025)" strokeWidth="0.8"/>
          <line x1="600" y1="710" x2="898" y2="710" stroke="rgba(255,255,255,0.040)" strokeWidth="0.8"/>

          {/* Wave layers at bottom */}
          <path d="M0 758 C150 742 350 762 600 748 C850 734 1050 756 1250 746 C1370 739 1420 746 1440 742 L1440 900 L0 900 Z" fill="rgba(0,8,22,0.55)"/>
          <path d="M0 802 C200 787 500 804 800 792 C1050 782 1300 795 1440 787 L1440 900 L0 900 Z" fill="rgba(0,8,22,0.70)"/>
          <path d="M0 842 C300 828 700 844 1000 834 C1200 826 1380 837 1440 832 L1440 900 L0 900 Z" fill="rgba(0,8,22,0.85)"/>

          <rect width="1440" height="900" fill="url(#waterGlow)"/>
        </svg>

        {/* Hero content layout */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <div className="h-20 shrink-0" />

          <div className="flex-1 flex items-end">
            <div className="flex w-full">

              {/* Left — headline + product details */}
              <div className="flex-1 px-8 md:px-20 pb-20">

                <p
                  className="animate-fade-up delay-100 text-[11px] tracking-[0.4em] uppercase mb-6"
                  style={{ color: "rgba(232,213,183,0.48)" }}
                >
                  Kolekcja — Offshore 01™ — SS25
                </p>

                <h1 className="font-display leading-none mb-10">
                  <span
                    className="animate-fade-up delay-200 block text-[clamp(4.5rem,11vw,11rem)]"
                    style={{ color: "#E8D5B7" }}
                  >
                    BUILT FOR
                  </span>
                  <span
                    className="animate-fade-up delay-300 block text-[clamp(4.5rem,11vw,11rem)]"
                    style={{ color: "#E8620A" }}
                  >
                    THE WATER.
                  </span>
                </h1>

                {/* Detail strip */}
                <div className="animate-fade-up delay-500 flex flex-wrap items-end gap-8 md:gap-12">

                  <div>
                    <p className="text-[10px] tracking-[0.35em] uppercase mb-2.5"
                      style={{ color: "rgba(232,213,183,0.38)" }}>Rozmiar</p>
                    <div className="flex gap-1.5">
                      {["S", "M", "L", "XL", "XXL"].map((sz) => (
                        <span
                          key={sz}
                          className="text-[11px] font-medium px-2.5 py-1.5 border"
                          style={{ borderColor: "rgba(232,213,183,0.22)", color: "rgba(232,213,183,0.68)", letterSpacing: "0.1em" }}
                        >
                          {sz}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.35em] uppercase mb-2.5"
                      style={{ color: "rgba(232,213,183,0.38)" }}>Min. zamówienie</p>
                    <p className="text-sm font-medium tracking-widest" style={{ color: "#E8D5B7" }}>5 SZTUK</p>
                  </div>

                  <Link
                    href="#zespoly"
                    className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase font-medium px-8 py-4 transition-opacity hover:opacity-90"
                    style={{ background: "#E8620A", color: "#E8D5B7" }}
                  >
                    Zapytaj o wycenę
                    <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                      <path d="M0 6h13M9 2l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Right — color variant thumbnails */}
              <div className="hidden lg:flex flex-col justify-end pb-20 pr-10 gap-2">
                <p className="text-[10px] tracking-[0.35em] uppercase mb-2"
                  style={{ color: "rgba(232,213,183,0.36)" }}>Kolory</p>
                {HERO_VARIANTS.map((v, i) => (
                  <div key={v.id} className="flex flex-col items-stretch" style={{ width: 88 }}>
                    <div
                      className="relative overflow-hidden"
                      style={{
                        height: 114,
                        clipPath: CUT_SM,
                        opacity: i === 0 ? 1 : 0.50,
                      }}
                    >
                      <div className="absolute inset-0" style={{ background: v.primary }} />
                      <div className="absolute inset-0" style={{
                        background: v.secondary,
                        clipPath: "polygon(100% 50%, 100% 100%, 0% 100%)",
                      }} />
                    </div>
                    {i === 0 && (
                      <div className="h-0.5 w-full mt-1" style={{ background: "#E8620A" }} />
                    )}
                    <span className="block text-center text-[10px] mt-1"
                      style={{ color: "rgba(232,213,183,0.38)", letterSpacing: "0.1em" }}>
                      0{v.id}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Scroll dot */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <div className="w-px h-10" style={{
              background: "linear-gradient(to bottom, rgba(232,213,183,0.38), transparent)"
            }} />
          </div>
        </div>
      </section>

      {/* ── TICKER ──────────────────────────────────────────────────────────── */}
      <div
        className="overflow-hidden py-3 border-y"
        style={{ background: "#E8D5B7", borderColor: "rgba(44,62,80,0.12)" }}
      >
        <div className="ticker-track">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="font-display text-sm mx-6"
              style={{ color: "#2C3E50", letterSpacing: "0.3em" }}>
              {item}
              <span className="mx-4" style={{ color: "#E8620A" }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── KOLEKCJA ────────────────────────────────────────────────────────── */}
      <section id="kolekcja" className="px-6 md:px-16 py-24" style={{ background: "#E8D5B7" }}>
        <div className="max-w-7xl mx-auto">

          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase mb-2"
                style={{ color: "rgba(44,62,80,0.42)" }}>Kolekcja</p>
              <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none"
                style={{ color: "#2C3E50" }}>KOLEKCJA SS25</h2>
            </div>
            <Link
              href="#"
              className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium border px-5 py-2.5 transition-colors"
              style={{ borderColor: "#2C3E50", color: "#2C3E50" }}
            >
              Wszystkie produkty
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M0 5h12M8 2l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* Product grid: 1 large featured + 4 smaller */}
          <div
            className="grid gap-3"
            style={{ gridTemplateColumns: "2fr 1fr 1fr", gridAutoRows: "260px" }}
          >
            {/* Featured card — spans 2 rows */}
            <div
              className="row-span-2 relative overflow-hidden group cursor-pointer"
              style={{ clipPath: CUT_LG }}
            >
              <div className="absolute inset-0" style={{ background: PRODUCTS[0].primary }} />
              <div className="absolute inset-0" style={{
                background: PRODUCTS[0].secondary,
                clipPath: "polygon(100% 62%, 100% 100%, 0% 100%)",
              }} />

              {/* Mini boat silhouette */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 530" fill="none" aria-hidden="true">
                <line x1="200" y1="420" x2="200" y2="80"  stroke="rgba(255,255,255,0.10)" strokeWidth="1.5"/>
                <polygon points="200,80 200,410 320,405"   fill="rgba(255,255,255,0.06)"/>
                <polygon points="200,80 200,398 128,403"   fill="rgba(255,255,255,0.04)"/>
                <line x1="200" y1="410" x2="320" y2="405" stroke="rgba(255,255,255,0.10)" strokeWidth="1.2"/>
                <path d="M 128,420 Q 200,430 310,424 L 306,440 Q 200,450 124,437 Z" fill="rgba(255,255,255,0.06)"/>
              </svg>

              {/* NOWOŚĆ badge */}
              <div className="absolute top-5 left-5 px-3 py-1" style={{ background: "#E8620A" }}>
                <span className="font-display text-sm tracking-widest" style={{ color: "#E8D5B7" }}>NOWOŚĆ</span>
              </div>

              {/* Text at bottom */}
              <div
                className="absolute inset-x-0 bottom-0 p-7"
                style={{ background: "linear-gradient(to top, rgba(26,37,47,0.85) 0%, transparent 100%)" }}
              >
                <p className="text-[10px] tracking-[0.4em] uppercase mb-2"
                  style={{ color: "rgba(232,213,183,0.52)" }}>
                  Vest · SS25 · od 89 zł/szt.
                </p>
                <h3 className="font-display text-5xl leading-tight mb-4" style={{ color: "#E8D5B7" }}>
                  {PRODUCTS[0].name}
                </h3>
                <div className="flex gap-2">
                  {[PRODUCTS[0].primary, PRODUCTS[0].secondary, "#E8620A"].map((c) => (
                    <div key={c} className="w-4 h-4 rounded-full border"
                      style={{ background: c, borderColor: "rgba(255,255,255,0.28)" }} />
                  ))}
                </div>
              </div>
            </div>

            {/* 4 smaller cards */}
            {PRODUCTS.slice(1).map((p) => (
              <div
                key={p.id}
                className="relative overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
                style={{ clipPath: CUT_MD }}
              >
                <div className="absolute inset-0" style={{ background: p.primary }} />
                <div className="absolute inset-0" style={{
                  background: p.secondary,
                  clipPath: "polygon(100% 42%, 100% 100%, 0% 100%)",
                }} />

                <div className="absolute top-3 right-8">
                  <span className="text-[10px] tracking-widest" style={{ color: "rgba(255,255,255,0.52)" }}>
                    {p.season}
                  </span>
                </div>

                <div
                  className="absolute inset-x-0 bottom-0 p-4"
                  style={{ background: "linear-gradient(to top, rgba(26,37,47,0.80) 0%, transparent 100%)" }}
                >
                  <p className="font-display text-xl leading-tight" style={{ color: "#E8D5B7" }}>{p.name}</p>
                  <p className="text-[10px] tracking-wider mt-0.5" style={{ color: "rgba(232,213,183,0.48)" }}>{p.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDITORIAL ───────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-24 pb-0" style={{ background: "#2C3E50" }}>
        <div className="px-8 md:px-20 max-w-7xl mx-auto pb-28">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            <h2 className="font-display leading-none">
              <span className="block text-[clamp(4rem,9vw,9rem)]" style={{ color: "#E8D5B7" }}>ŻEGLARSKA</span>
              <span className="block text-[clamp(4rem,9vw,9rem)]" style={{ color: "#E8620A" }}>ODZIEŻ</span>
              <span className="block text-[clamp(4rem,9vw,9rem)]" style={{ color: "#E8D5B7" }}>SPORTOWA.</span>
            </h2>

            <div className="flex flex-col justify-between gap-12 pt-4 md:pt-16">
              <p className="text-base leading-relaxed max-w-sm"
                style={{ color: "rgba(232,213,183,0.62)" }}>
                Twój zespół zasługuje na odzież z prawdziwymi barwami. Projektujemy
                kity żeglarskie dla teamów sportowych od 5 osób — vesty, longsleeve,
                t-shirty. Twoje kolory, twój krój.
              </p>

              <div className="flex gap-12">
                {[
                  { num: "12",   unit: "Realizacji" },
                  { num: "165+", unit: "Sztuk" },
                  { num: "3",    unit: "Kategorie" },
                ].map((s) => (
                  <div key={s.unit}>
                    <p className="font-display text-6xl" style={{ color: "#E8620A" }}>{s.num}</p>
                    <p className="text-[11px] tracking-[0.3em] uppercase mt-1"
                      style={{ color: "rgba(232,213,183,0.42)" }}>{s.unit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Wave — cream below */}
        <div className="relative h-20 overflow-hidden">
          <svg viewBox="0 0 1440 80" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0 40 C240 80 480 0 720 40 C960 80 1200 0 1440 40 L1440 80 L0 80 Z" fill="#E8D5B7"/>
          </svg>
        </div>
      </section>

      {/* ── REALIZACJE TEASER ────────────────────────────────────────────────── */}
      <section className="px-6 md:px-16 py-24" style={{ background: "#E8D5B7" }}>
        <div className="max-w-7xl mx-auto">

          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase mb-2"
                style={{ color: "rgba(44,62,80,0.42)" }}>Portfolio</p>
              <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-none"
                style={{ color: "#2C3E50" }}>
                OSTATNIE<br/>REALIZACJE
              </h2>
            </div>
            <Link
              href="/realizacje"
              className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium border px-5 py-2.5 transition-colors"
              style={{ borderColor: "#2C3E50", color: "#2C3E50" }}
            >
              Wszystkie realizacje
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M0 5h12M8 2l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {REALIZACJE_PREVIEW.map((r) => (
              <Link key={r.id} href="/realizacje"
                className="relative overflow-hidden block group transition-transform duration-300 hover:-translate-y-1"
                style={{ clipPath: CUT_MD }}
              >
                {/* Color area */}
                <div className="relative h-52">
                  <div className="absolute inset-0" style={{ background: r.primary }} />
                  <div className="absolute inset-0" style={{
                    background: r.secondary,
                    clipPath: "polygon(100% 42%, 100% 100%, 0% 100%)",
                  }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl select-none"
                      style={{ color: "rgba(255,255,255,0.10)", mixBlendMode: "overlay" }}>
                      {r.slug}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 px-2 py-1"
                    style={{ background: "rgba(0,0,0,0.32)", backdropFilter: "blur(4px)" }}>
                    <span className="text-[10px] tracking-[0.3em] uppercase"
                      style={{ color: "rgba(255,255,255,0.85)" }}>{r.type}</span>
                  </div>
                  <div className="absolute top-4 right-8">
                    <span className="text-[10px] tracking-widest"
                      style={{ color: "rgba(255,255,255,0.58)" }}>{r.year}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5" style={{ background: "#2C3E50" }}>
                  <p className="font-display text-2xl leading-tight" style={{ color: "#E8D5B7" }}>{r.team}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] tracking-widest uppercase"
                      style={{ color: "rgba(232,213,183,0.42)" }}>Gdynia</span>
                    <span className="font-display text-sm" style={{ color: "#E8620A" }}>{r.qty} SZT.</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/realizacje"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium border px-6 py-3"
              style={{ borderColor: "#2C3E50", color: "#2C3E50" }}>
              Wszystkie realizacje →
            </Link>
          </div>
        </div>
      </section>

      {/* ── DLA TEAMÓW ──────────────────────────────────────────────────────── */}
      <section id="zespoly" className="px-6 md:px-16 py-24" style={{ background: "#2C3E50" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4"
              style={{ color: "rgba(232,213,183,0.38)" }}>Dla teamów</p>
            <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-none" style={{ color: "#E8D5B7" }}>
              WŁASNE BARWY.<br/>WŁASNY KIT.
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(232,213,183,0.58)" }}>
              Projekty na zamówienie dla teamów żeglarskich od 5 osób. Nasz projektant
              dobiera krój, Ty wybierasz barwy i logo.
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase font-medium px-8 py-4 transition-opacity hover:opacity-90"
              style={{ background: "#E8620A", color: "#E8D5B7" }}
            >
              Wyślij zapytanie
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path d="M0 6h13M9 2l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        className="px-8 md:px-20 py-14 border-t"
        style={{ background: "#1a252f", borderColor: "rgba(232,213,183,0.08)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="font-display text-3xl tracking-[0.18em]" style={{ color: "#E8D5B7" }}>
              GPUMPKIN
            </span>
            <p className="text-[11px] tracking-widest mt-1.5 uppercase"
              style={{ color: "rgba(232,213,183,0.32)" }}>
              Port Gdynia · 54°31′N 18°33′E
            </p>
          </div>
          <ul className="flex gap-8 list-none">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href}
                  className="text-[11px] tracking-[0.25em] uppercase transition-opacity hover:opacity-100"
                  style={{ color: "rgba(232,213,183,0.42)" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-[11px]" style={{ color: "rgba(232,213,183,0.28)" }}>© 2026 GPUMPKIN</p>
        </div>
      </footer>

    </main>
  );
}
