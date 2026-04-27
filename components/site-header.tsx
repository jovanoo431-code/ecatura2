"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import {
  Search,
  ShoppingCart,
  User,
  Phone,
  Mail,
  Truck,
  Menu,
  X,
  ChevronDown,
  FileText,
} from "lucide-react"
import { useActivePath } from "@/hooks/use-active-path"
import { cn } from "@/lib/utils"

const categorie = [
  { label: "Batterie e caricabatterie", href: "/categoria/batterie-caricabatterie/" },
  { label: "Componenti elettrici", href: "/categoria/componenti-elettrici/" },
  { label: "Componenti meccaniche", href: "/categoria/componenti-meccaniche/" },
  { label: "Componenti strutturali", href: "/categoria/componenti-strutturali/" },
  { label: "Filtri", href: "/categoria/filtri/" },
  { label: "Joystick e scatole controllo", href: "/categoria/joystick-scatole-di-controllo/" },
  { label: "Parti del motore", href: "/categoria/parti-del-motore/" },
  { label: "Parti idrauliche", href: "/categoria/parti-idrauliche/" },
  { label: "Parti meccaniche", href: "/categoria/parti-meccaniche/" },
  { label: "Ruote e pneumatici", href: "/categoria/ruote-pneumatici/" },
  { label: "Sicurezza e manutenzione", href: "/categoria/sicurezza-manutenzione/" },
  { label: "Trasmissioni", href: "/categoria/trasmissioni/" },
] as const

const brands = ["Genie", "JLG", "Haulotte", "Manitou", "Skyjack", "Snorkel", "Niftylift"] as const

const navLinks: ReadonlyArray<readonly [string, string]> = [
  ["Shop", "/shop"],
  ["Cerca per modello", "/cerca-per-modello"],
  ["Brand", "/brand"],
  ["Offerte", "/offerte"],
  ["Chi siamo", "/chi-siamo"],
  ["Blog", "/blog"],
  ["Contatti", "/contatti"],
]

function NavLink({ label, href }: { label: string; href: string }) {
  const active = useActivePath(href, "prefix")
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "px-4 py-3 text-sm font-medium transition-colors block",
        active
          ? "text-primary"
          : "text-foreground/80 hover:text-foreground hover:bg-muted/60",
      )}
    >
      {label}
      {active ? (
        <span aria-hidden="true" className="block h-0.5 w-full bg-primary mt-1.5 -mb-3 rounded-full" />
      ) : null}
    </Link>
  )
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const megaButtonRef = useRef<HTMLButtonElement | null>(null)
  const megaPanelRef = useRef<HTMLDivElement | null>(null)
  const mobileFirstFocusRef = useRef<HTMLButtonElement | null>(null)

  const megaPanelId = useId()
  const mobilePanelId = useId()

  // Collapse utility bar after small scroll for tighter above-the-fold
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // ESC + outside click to close mega-menu
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false)
        megaButtonRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node | null
      if (
        megaPanelRef.current &&
        !megaPanelRef.current.contains(t) &&
        !megaButtonRef.current?.contains(t)
      ) {
        setMegaOpen(false)
      }
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onClick)
    }
  }, [megaOpen])

  // Body scroll lock + ESC for mobile menu
  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    document.addEventListener("keydown", onKey)
    // focus first interactive element in mobile menu
    requestAnimationFrame(() => mobileFirstFocusRef.current?.focus())
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Utility bar — collapses after scroll for a tighter header */}
      <div
        className={cn(
          "hidden md:block bg-secondary text-on-dark text-xs overflow-hidden transition-[max-height,opacity] duration-300 ease-out on-dark",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
        )}
        aria-hidden={scrolled}
      >
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:+393533296926"
              className="flex items-center gap-2 hover:text-primary-bright transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-primary-bright" aria-hidden="true" />
              <span className="font-medium tabular">+39 353 3296 926</span>
            </a>
            <a
              href="mailto:info@ecatura.it"
              className="flex items-center gap-2 hover:text-primary-bright transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-primary-bright" aria-hidden="true" />
              info@ecatura.it
            </a>
            <span className="flex items-center gap-2 text-on-dark-muted">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              Spedizione in 24/48h in tutta Italia
            </span>
          </div>
          <div className="flex items-center gap-4 text-on-dark">
            <Link href="/richiedi-preventivo" className="hover:text-primary-bright transition-colors">
              Richiedi preventivo
            </Link>
            <span aria-hidden="true" className="opacity-30">|</span>
            <Link href="/contatti" className="hover:text-primary-bright transition-colors">
              Assistenza
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 flex items-center gap-4 md:gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Ecatura — Home">
            <img
              src="/ecatura-logo.svg"
              alt="Ecatura — Ricambi per piattaforme aeree"
              width={180}
              height={28}
              className="h-7 md:h-8 w-auto"
            />
          </Link>

          {/* Search */}
          <form
            role="search"
            aria-label="Ricerca ricambi"
            className="hidden md:flex flex-1 max-w-2xl relative"
            action="/shop"
          >
            <div className="relative flex w-full rounded-md border border-border bg-surface-3 focus-within:border-primary focus-within:bg-background transition-colors">
              <label htmlFor="brand-filter" className="sr-only">
                Filtra per marca
              </label>
              <select
                id="brand-filter"
                name="brand"
                className="text-sm bg-transparent border-r border-border px-3 py-2.5 outline-none cursor-pointer text-foreground"
                defaultValue=""
              >
                <option value="">Tutti i brand</option>
                {brands.map((b) => (
                  <option key={b} value={b.toLowerCase()}>
                    {b}
                  </option>
                ))}
              </select>
              <label htmlFor="site-search" className="sr-only">
                Cerca per codice, modello o descrizione
              </label>
              <input
                id="site-search"
                type="search"
                name="s"
                placeholder="Cerca per codice, modello o descrizione (es. GE-39542)..."
                className="flex-1 bg-transparent px-4 py-2.5 outline-none text-sm placeholder:text-muted-foreground"
                autoComplete="off"
              />
              <button
                type="submit"
                className="px-5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2 font-semibold text-sm rounded-r-md"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="hidden lg:inline">Cerca</span>
                <span className="sr-only lg:hidden">Cerca</span>
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 md:gap-2 ml-auto">
            <Link
              href="/richiedi-preventivo"
              className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Preventivo
            </Link>
            <Link
              href="/account"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
              aria-label="Accedi al tuo account"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Accedi</span>
            </Link>
            <Link
              href="/carrello"
              className="relative flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors on-dark"
              aria-label="Carrello, 0 articoli"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Carrello</span>
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center tabular"
                data-cart-count
              >
                0
              </span>
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobilePanelId}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded-md hover:bg-muted"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Categories nav (desktop) */}
        <nav
          aria-label="Categorie principali"
          className="hidden md:block border-t border-border"
        >
          <div className="mx-auto max-w-7xl px-6 flex items-center">
            <button
              ref={megaButtonRef}
              type="button"
              aria-haspopup="true"
              aria-expanded={megaOpen}
              aria-controls={megaPanelId}
              onClick={() => setMegaOpen((v) => !v)}
              className="flex items-center gap-2 px-4 py-3 -ml-4 bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              Tutte le categorie
              <ChevronDown
                aria-hidden="true"
                className={cn("h-4 w-4 transition-transform", megaOpen && "rotate-180")}
              />
            </button>
            <ul className="flex items-center gap-1 ml-2">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <NavLink label={label} href={href} />
                </li>
              ))}
            </ul>
            <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground py-3">
              <span className="stock-in inline-flex items-center">
                <span className="stock-dot pulse-ring" aria-hidden="true" />
              </span>
              <span className="tabular">15.247 ricambi disponibili</span>
            </div>
          </div>

          {megaOpen && (
            <div
              ref={megaPanelRef}
              id={megaPanelId}
              role="region"
              aria-label="Tutte le categorie"
              className="border-t border-border bg-background shadow-lg"
            >
              <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
                {categorie.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    onClick={() => setMegaOpen(false)}
                    className="text-sm text-foreground/80 hover:text-primary py-2 hover:bg-muted/40 px-3 -mx-3 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{c.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 -rotate-90 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-0 top-[64px] bg-black/40 backdrop-blur-sm"
          />
          <div
            id={mobilePanelId}
            role="dialog"
            aria-modal="true"
            aria-label="Menu di navigazione"
            className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-2xl max-h-[calc(100vh-64px)] overflow-y-auto"
          >
            <div className="px-4 py-5 space-y-5">
              <form action="/shop" role="search" aria-label="Ricerca mobile" className="space-y-2">
                <div className="flex">
                  <label htmlFor="mobile-search" className="sr-only">
                    Cerca ricambio
                  </label>
                  <input
                    id="mobile-search"
                    ref={mobileFirstFocusRef as unknown as React.RefObject<HTMLInputElement>}
                    type="search"
                    name="s"
                    placeholder="Cerca per codice o modello..."
                    className="flex-1 px-4 py-3 rounded-l-md border border-border bg-muted/40 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Cerca"
                    className="px-4 bg-primary text-primary-foreground rounded-r-md"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <label htmlFor="mobile-brand" className="sr-only">
                  Filtra per marca
                </label>
                <select
                  id="mobile-brand"
                  name="brand"
                  defaultValue=""
                  className="w-full px-3 py-2.5 rounded-md border border-border bg-muted/40 text-sm"
                >
                  <option value="">Tutti i brand</option>
                  {brands.map((b) => (
                    <option key={b} value={b.toLowerCase()}>
                      {b}
                    </option>
                  ))}
                </select>
              </form>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.slice(0, 6).map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 rounded-md bg-muted/40 hover:bg-muted text-sm font-medium text-center"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div>
                <div className="text-eyebrow text-muted-foreground mb-3">
                  Categorie
                </div>
                <ul className="space-y-1">
                  {categorie.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2.5 rounded-md hover:bg-muted text-sm font-medium"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-4 grid grid-cols-2 gap-2 text-sm">
                <a
                  href="tel:+393533296926"
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-md bg-secondary text-secondary-foreground"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Chiama
                </a>
                <Link
                  href="/richiedi-preventivo"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-border"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Preventivo
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
