import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Search, ShieldCheck } from "lucide-react"

const quickSearches = ["Filtri", "Batterie", "Joystick", "Pompe idrauliche", "Pneumatici"]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative bg-secondary text-secondary-foreground overflow-hidden on-dark"
    >
      {/* Blueprint dot pattern */}
      <div
        className="absolute inset-0 blueprint-dots opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      {/* Top accent strip */}
      <div
        className="absolute top-0 right-0 w-1/3 h-1.5 bg-primary-bright"
        aria-hidden="true"
      />
      {/* Industrial corner marks */}
      <div
        className="hidden md:block absolute top-6 left-6 text-on-dark-muted text-mono-tag z-10"
        aria-hidden="true"
      >
        EC<span className="text-primary-bright mx-1">·</span>01
      </div>
      <div
        className="hidden md:block absolute top-6 right-6 text-on-dark-muted text-mono-tag z-10"
        aria-hidden="true"
      >
        IT<span className="text-primary-bright mx-1">·</span>VI
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 pt-16 md:pt-20 lg:pt-24 pb-20 md:pb-24 lg:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Text column */}
        <div className="lg:col-span-7 z-10">
          <div className="reveal stamp-badge text-primary-bright" style={{ borderColor: "rgba(125,170,255,0.45)" }}>
            <span
              aria-hidden="true"
              className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]"
            />
            Specialisti dal 2008 — Thiene (VI)
          </div>

          <h1
            id="hero-title"
            className="reveal text-display-xl mt-6 leading-[1.02]"
            data-delay="80"
          >
            Ricambi per piattaforme aeree.{" "}
            <span className="text-primary-bright">Subito disponibili,</span> sempre
            certificati
            <span className="brand-dot-lg" aria-hidden="true" />
          </h1>

          <p
            className="reveal mt-6 text-lg text-on-dark max-w-xl leading-relaxed"
            data-delay="160"
          >
            Oltre 15.000 ricambi originali e compatibili per Genie, JLG, Haulotte,
            Manitou, Skyjack e tutti i principali brand. Spedizione in 24/48h, supporto
            tecnico dedicato.
          </p>

          {/* Hero search */}
          <form
            role="search"
            aria-label="Ricerca rapida ricambio"
            action="/shop"
            className="reveal mt-8 flex flex-col sm:flex-row gap-2 max-w-2xl"
            data-delay="220"
          >
            <div className="flex-1 relative">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
              />
              <label htmlFor="hero-search" className="sr-only">
                Codice produttore o modello del mezzo
              </label>
              <input
                id="hero-search"
                type="search"
                name="s"
                placeholder="Codice produttore o modello (es. Genie GS-1930)"
                className="w-full pl-12 pr-4 py-4 rounded-md bg-background text-foreground border-2 border-transparent focus:border-primary-bright outline-none text-base placeholder:text-muted-foreground tabular"
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-bold rounded-md hover:bg-primary/90 transition-colors text-base whitespace-nowrap"
            >
              Cerca ricambio
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

          {/* Quick search chips */}
          <div className="reveal mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" data-delay="280">
            <span className="text-on-dark-muted">Ricerca rapida:</span>
            {quickSearches.map((q) => (
              <Link
                key={q}
                href={`/shop?q=${encodeURIComponent(q.toLowerCase())}`}
                className="text-on-dark hover:text-primary-bright border-b border-white/20 hover:border-primary-bright transition-colors"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>

        {/* Image column */}
        <div className="reveal-right lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border-2 border-primary-bright/30 bracket-corners">
            <Image
              src="/hero-aerial-platform.jpg"
              alt="Piattaforma aerea telescopica gialla in alta quota — ricambi disponibili Ecatura"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/10 to-transparent"
            />
            {/* Inline mono spec tag */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-mono-tag text-on-dark-muted">
              <span>SPEC<span className="text-primary-bright mx-1">·</span>01</span>
              <span aria-hidden="true">/ ECATURA</span>
            </div>
          </div>

          {/* Single floating credibility card — kept the strongest one only */}
          <div className="absolute -bottom-6 -left-6 hidden lg:flex items-center gap-3 bg-background text-foreground rounded-md shadow-2xl p-5 border border-border max-w-[280px] corner-notch-sm">
            <div className="h-12 w-12 rounded-md bg-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
            </div>
            <div>
              <div className="text-price text-2xl leading-none">98,4%</div>
              <div className="text-xs text-muted-foreground mt-1 leading-snug">
                Ordini consegnati nei tempi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
