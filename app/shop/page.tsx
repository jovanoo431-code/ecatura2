import type { Metadata } from "next"
import Link from "next/link"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/layout/section"
import { ProductCard, type Product } from "@/components/product-card"
import { PriceRangeInput } from "@/components/shop/price-range-input"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbList } from "@/lib/structured-data"

export const metadata: Metadata = {
  title: "Shop ricambi piattaforme aeree | 15.000+ articoli | Ecatura",
  description:
    "Shop online Ecatura: oltre 15.000 ricambi originali e compatibili per piattaforme aeree Genie, JLG, Haulotte, Manitou, Skyjack. Filtra per categoria, brand e modello.",
  alternates: { canonical: "/shop" },
}

const categorie = [
  { slug: "batterie-caricabatterie", label: "Batterie e caricabatterie", count: 412 },
  { slug: "componenti-elettrici", label: "Componenti elettrici", count: 1847 },
  { slug: "componenti-meccaniche", label: "Componenti meccaniche", count: 2103 },
  { slug: "filtri", label: "Filtri", count: 386 },
  { slug: "joystick-scatole-di-controllo", label: "Joystick e scatole controllo", count: 234 },
  { slug: "parti-del-motore", label: "Parti del motore", count: 1502 },
  { slug: "parti-idrauliche", label: "Parti idrauliche", count: 2941 },
  { slug: "ruote-pneumatici", label: "Ruote e pneumatici", count: 488 },
  { slug: "sicurezza-manutenzione", label: "Sicurezza e manutenzione", count: 671 },
  { slug: "trasmissioni", label: "Trasmissioni", count: 312 },
]

const brands = [
  { slug: "genie", label: "Genie", count: 4521 },
  { slug: "jlg", label: "JLG", count: 3892 },
  { slug: "haulotte", label: "Haulotte", count: 2104 },
  { slug: "manitou", label: "Manitou", count: 1647 },
  { slug: "skyjack", label: "Skyjack", count: 1431 },
  { slug: "snorkel", label: "Snorkel", count: 821 },
  { slug: "niftylift", label: "Niftylift", count: 412 },
]

const products: Product[] = [
  {
    sku: "EC-STR-2401",
    title: "Lampeggiante stroboscopico LED 12-24V",
    brand: "Universale",
    image: "/product-strobe.jpg",
    price: 89,
    oldPrice: 119,
    discount: 25,
    stock: "in",
    href: "/prodotto/ec-str-2401",
  },
  {
    sku: "EC-JOY-GS3084",
    title: "Joystick di controllo per Genie GS-1930 / GS-2032",
    brand: "Genie",
    image: "/product-joystick.jpg",
    price: 245,
    stock: "in",
    href: "/prodotto/ec-joy-gs3084",
  },
  {
    sku: "EC-FIL-28160",
    title: "Filtro idraulico cartuccia 10µ JLG 70022128",
    brand: "JLG",
    image: "/product-filter.jpg",
    price: 32.5,
    oldPrice: 42,
    discount: 23,
    stock: "in",
    href: "/prodotto/ec-fil-28160",
  },
  {
    sku: "EC-MOT-44923",
    title: "Motorino avviamento Kubota D902 — Haulotte Compact",
    brand: "Haulotte",
    image: "/platform-scissor.jpg",
    price: 312,
    stock: "out",
    href: "/prodotto/ec-mot-44923",
  },
  {
    sku: "EC-BAT-12V100",
    title: "Batteria Trazione 12V 100Ah AGM Deep Cycle",
    brand: "Universale",
    image: "/product-strobe.jpg",
    price: 199,
    oldPrice: 249,
    discount: 20,
    stock: "in",
    href: "/prodotto/ec-bat-12v100",
  },
  {
    sku: "EC-VAL-4321",
    title: "Valvola idraulica direzionale Manitou 160 ATJ",
    brand: "Manitou",
    image: "/product-joystick.jpg",
    price: 178,
    stock: "low",
    href: "/prodotto/ec-val-4321",
  },
  {
    sku: "EC-FIL-AIR-9821",
    title: "Filtro aria motore Skyjack SJ III 4626",
    brand: "Skyjack",
    image: "/product-filter.jpg",
    price: 24.9,
    stock: "in",
    href: "/prodotto/ec-fil-air-9821",
  },
  {
    sku: "EC-PNE-15500",
    title: "Pneumatico solido 15x5 per piattaforme verticali",
    brand: "Universale",
    image: "/platform-articulated.jpg",
    price: 145,
    oldPrice: 169,
    discount: 14,
    stock: "in",
    href: "/prodotto/ec-pne-15500",
  },
]

type ShopSearchParams = {
  q?: string
  cat?: string | string[]
  brand?: string | string[]
  stock?: string
  sort?: string
  page?: string
  min?: string
  max?: string
}

function asArray(v: string | string[] | undefined): string[] {
  if (!v) return []
  return Array.isArray(v) ? v : [v]
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>
}) {
  const sp = await searchParams
  const q = sp.q ?? ""
  const selectedCats = asArray(sp.cat)
  const selectedBrands = asArray(sp.brand)
  const stockOnly = sp.stock === "in"
  const sort = sp.sort ?? "popular"
  const page = Number(sp.page ?? "1")

  const totalPages = 28
  const totalCount = 15247

  // Active filter chips
  const activeFilters: Array<{ label: string; href: string }> = []
  if (q) activeFilters.push({ label: `“${q}”`, href: removeParam(sp, "q") })
  selectedCats.forEach((slug) => {
    const c = categorie.find((x) => x.slug === slug)
    if (c) activeFilters.push({ label: c.label, href: removeArrayParam(sp, "cat", slug) })
  })
  selectedBrands.forEach((slug) => {
    const b = brands.find((x) => x.slug === slug)
    if (b) activeFilters.push({ label: b.label, href: removeArrayParam(sp, "brand", slug) })
  })
  if (stockOnly) activeFilters.push({ label: "Disponibile subito", href: removeParam(sp, "stock") })

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Shop ricambi"
          title="15.000+ ricambi originali e compatibili"
          description="Trova il pezzo giusto in pochi click. Filtra per categoria, brand o modello del mezzo. Spedizione 24/48h con tracking incluso."
          breadcrumbs={[{ label: "Shop" }]}
        />

        <Section padding="md" tone="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar filters */}
            <aside className="lg:col-span-3" aria-labelledby="filters-heading">
              <h2 id="filters-heading" className="sr-only">
                Filtri
              </h2>

              <form
                action="/shop"
                method="get"
                className="space-y-6"
                aria-label="Filtra prodotti"
              >
                {/* Search */}
                <div>
                  <label htmlFor="shop-search" className="text-eyebrow text-foreground mb-2 inline-flex items-center gap-2">
                    <span className="block h-1.5 w-1.5 bg-primary rounded-[1px]" aria-hidden="true" />
                    Cerca ricambio
                  </label>
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id="shop-search"
                      name="q"
                      type="search"
                      defaultValue={q}
                      placeholder="Codice o nome..."
                      className="w-full pl-10 pr-3 py-2.5 rounded-md border border-border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <FilterBlock title="Categoria" n="01">
                  <ul className="space-y-2">
                    {categorie.map((c) => (
                      <li key={c.slug}>
                        <label className="flex items-center justify-between text-sm hover:text-primary cursor-pointer group">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              name="cat"
                              value={c.slug}
                              defaultChecked={selectedCats.includes(c.slug)}
                              className="h-4 w-4 rounded border-border accent-primary"
                            />
                            <span>{c.label}</span>
                          </span>
                          <span className="text-mono-tag text-muted-foreground">
                            {c.count.toLocaleString("it-IT")}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </FilterBlock>

                <FilterBlock title="Marca compatibile" n="02">
                  <ul className="space-y-2">
                    {brands.map((b) => (
                      <li key={b.slug}>
                        <label className="flex items-center justify-between text-sm hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              name="brand"
                              value={b.slug}
                              defaultChecked={selectedBrands.includes(b.slug)}
                              className="h-4 w-4 rounded border-border accent-primary"
                            />
                            <span>{b.label}</span>
                          </span>
                          <span className="text-mono-tag text-muted-foreground">
                            {b.count.toLocaleString("it-IT")}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </FilterBlock>

                <FilterBlock title="Disponibilità" n="03">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      name="stock"
                      value="in"
                      defaultChecked={stockOnly}
                      className="h-4 w-4 rounded border-border accent-primary"
                    />
                    <span className="inline-flex items-center gap-2">
                      <span className="stock-dot bg-success" aria-hidden="true" />
                      Disponibile subito
                    </span>
                  </label>
                </FilterBlock>

                <FilterBlock title="Prezzo" n="04">
                  <PriceRangeInput />
                </FilterBlock>

                {/* Preserve sort + page on submit */}
                {sort !== "popular" && <input type="hidden" name="sort" value={sort} />}

                <div className="flex flex-col gap-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
                  >
                    Applica filtri
                  </button>
                  {activeFilters.length > 0 && (
                    <Link
                      href="/shop"
                      className="w-full text-center py-2.5 rounded-md border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                    >
                      Reimposta tutto
                    </Link>
                  )}
                </div>
              </form>
            </aside>

            {/* Product grid */}
            <section className="lg:col-span-9" aria-label="Prodotti">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-border">
                <p className="text-sm text-muted-foreground">
                  Mostrando <span className="font-semibold text-foreground tabular-nums">{products.length}</span> di{" "}
                  <span className="font-semibold text-foreground tabular-nums">
                    {totalCount.toLocaleString("it-IT")}
                  </span>{" "}
                  ricambi
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="lg:hidden inline-flex items-center gap-2 px-3 py-2 rounded-md border border-border text-sm"
                  >
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filtri
                  </button>
                  <form action="/shop" method="get" className="contents">
                    {q && <input type="hidden" name="q" value={q} />}
                    {selectedCats.map((c) => (
                      <input key={c} type="hidden" name="cat" value={c} />
                    ))}
                    {selectedBrands.map((b) => (
                      <input key={b} type="hidden" name="brand" value={b} />
                    ))}
                    {stockOnly && <input type="hidden" name="stock" value="in" />}
                    <label htmlFor="sort" className="sr-only">
                      Ordina per
                    </label>
                    <select
                      id="sort"
                      name="sort"
                      defaultValue={sort}
                      className="text-sm bg-background border border-border rounded-md px-3 py-2 outline-none cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="popular">Più venduti</option>
                      <option value="new">Novità</option>
                      <option value="price-asc">Prezzo: dal più basso</option>
                      <option value="price-desc">Prezzo: dal più alto</option>
                      <option value="rating">Più recensiti</option>
                    </select>
                    <button
                      type="submit"
                      className="text-mono-tag underline-offset-4 hover:underline text-foreground"
                    >
                      Applica
                    </button>
                  </form>
                </div>
              </div>

              {/* Active filter chips */}
              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-eyebrow text-muted-foreground mr-1">
                    Filtri attivi
                  </span>
                  {activeFilters.map((f, i) => (
                    <Link
                      key={i}
                      href={f.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/15 transition-colors"
                    >
                      {f.label}
                      <X className="h-3 w-3" aria-hidden="true" />
                      <span className="sr-only">Rimuovi filtro</span>
                    </Link>
                  ))}
                </div>
              )}

              <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((p, i) => (
                  <li key={p.sku}>
                    <ProductCard product={p} index={i} />
                  </li>
                ))}
              </ul>

              {/* Pagination */}
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                buildHref={(n) => buildPageHref(sp, n)}
              />
            </section>
          </div>
        </Section>

        {/* SEO content */}
        <Section padding="md" tone="muted" className="border-t border-border">
          <div className="mx-auto max-w-3xl">
            <div className="section-num mb-4">
              <span>SE</span>
              Sul nostro shop online
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-balance">
              Tutti i ricambi per piattaforme aeree in un unico shop
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Ecatura è il punto di riferimento italiano per i ricambi destinati a
              piattaforme aeree, sollevatori telescopici e mezzi di sollevamento.
              Spediamo in tutta Italia in 24/48h, con un magazzino di oltre 15.000
              articoli sempre disponibili e un team tecnico pronto ad aiutarti
              nell&apos;identificazione del codice giusto.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-3 text-pretty">
              Lavoriamo con tutti i principali brand del settore: Genie, JLG, Haulotte,
              Manitou, Skyjack, Snorkel, Niftylift e molti altri. Ogni ricambio è
              testato e garantito, con possibilità di reso gratuito entro 14 giorni.
            </p>
          </div>
        </Section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
      <JsonLd
        data={breadcrumbList([
          { name: "Home", url: "/" },
          { name: "Shop", url: "/shop" },
        ])}
      />
    </>
  )
}

function FilterBlock({
  title,
  n,
  children,
}: {
  title: string
  n: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="border-b border-border pb-5">
      <legend className="text-eyebrow text-foreground mb-3 inline-flex items-center gap-2">
        <span
          className="text-mono-tag text-muted-foreground/70"
          aria-hidden="true"
        >
          {n}
        </span>
        {title}
      </legend>
      {children}
    </fieldset>
  )
}

function Pagination({
  currentPage,
  totalPages,
  buildHref,
}: {
  currentPage: number
  totalPages: number
  buildHref: (n: number) => string
}) {
  const pages = paginationRange(currentPage, totalPages)
  return (
    <nav aria-label="Paginazione" className="mt-10 flex items-center justify-center gap-2 flex-wrap">
      {currentPage > 1 && (
        <Link
          href={buildHref(currentPage - 1)}
          rel="prev"
          className="h-10 px-4 inline-flex items-center rounded-md text-sm font-semibold bg-card border border-border hover:bg-muted transition-colors"
          aria-label="Pagina precedente"
        >
          Precedente
        </Link>
      )}
      {pages.map((p, i) =>
        p === "..." ? (
          <span
            key={`gap-${i}`}
            className="h-10 w-10 inline-flex items-center justify-center text-sm text-muted-foreground"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <Link
            key={p}
            href={buildHref(p)}
            aria-current={p === currentPage ? "page" : undefined}
            aria-label={`Pagina ${p}`}
            className={`h-10 w-10 inline-flex items-center justify-center rounded-md text-sm font-semibold tabular-nums transition-colors ${
              p === currentPage
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border hover:bg-muted text-foreground"
            }`}
          >
            {p}
          </Link>
        ),
      )}
      {currentPage < totalPages && (
        <Link
          href={buildHref(currentPage + 1)}
          rel="next"
          className="h-10 px-4 inline-flex items-center rounded-md text-sm font-semibold bg-card border border-border hover:bg-muted transition-colors"
          aria-label="Pagina successiva"
        >
          Successiva
        </Link>
      )}
    </nav>
  )
}

function paginationRange(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const out: (number | "...")[] = [1]
  if (current > 3) out.push("...")
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  for (let i = start; i <= end; i++) out.push(i)
  if (current < total - 2) out.push("...")
  out.push(total)
  return out
}

function buildSearch(sp: ShopSearchParams): URLSearchParams {
  const params = new URLSearchParams()
  if (sp.q) params.set("q", sp.q)
  asArray(sp.cat).forEach((c) => params.append("cat", c))
  asArray(sp.brand).forEach((b) => params.append("brand", b))
  if (sp.stock) params.set("stock", sp.stock)
  if (sp.sort) params.set("sort", sp.sort)
  if (sp.min) params.set("min", sp.min)
  if (sp.max) params.set("max", sp.max)
  return params
}

function buildPageHref(sp: ShopSearchParams, n: number): string {
  const params = buildSearch(sp)
  if (n > 1) params.set("page", String(n))
  const qs = params.toString()
  return qs ? `/shop?${qs}` : "/shop"
}

function removeParam(sp: ShopSearchParams, key: keyof ShopSearchParams): string {
  const params = buildSearch(sp)
  params.delete(key)
  const qs = params.toString()
  return qs ? `/shop?${qs}` : "/shop"
}

function removeArrayParam(
  sp: ShopSearchParams,
  key: "cat" | "brand",
  value: string,
): string {
  const params = buildSearch(sp)
  const remaining = params.getAll(key).filter((v) => v !== value)
  params.delete(key)
  remaining.forEach((v) => params.append(key, v))
  const qs = params.toString()
  return qs ? `/shop?${qs}` : "/shop"
}
