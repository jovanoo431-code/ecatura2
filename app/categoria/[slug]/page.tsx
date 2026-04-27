import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Search, SlidersHorizontal, Star, ArrowRight, Check, Truck } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"

const CATEGORIES: Record<
  string,
  {
    title: string
    description: string
    seoText: string[]
    count: number
  }
> = {
  "batterie-caricabatterie": {
    title: "Batterie e caricabatterie",
    description:
      "Batterie trazione e di servizio, caricabatterie elettronici e accessori per piattaforme aeree e mezzi di sollevamento.",
    count: 412,
    seoText: [
      "Le batterie sono il cuore delle piattaforme aeree elettriche. Una batteria scarica o a fine vita può fermare l'intero cantiere. In Ecatura trovi un assortimento completo di batterie a trazione AGM, GEL e al litio per tutte le piattaforme principali: Genie, JLG, Haulotte, Skyjack.",
      "Spediamo in 24/48h con tracking e installazione facile. Tutte le batterie sono garantite e provengono da produttori certificati. Hai dubbi sulla compatibilità? Mandaci la matricola del mezzo e ti confermiamo il modello esatto.",
    ],
  },
  "componenti-elettrici": {
    title: "Componenti elettrici",
    description:
      "Cablaggi, relè, sensori, contatti e tutta la componentistica elettrica per piattaforme aeree.",
    count: 1847,
    seoText: [
      "L'impianto elettrico è uno dei punti più critici delle piattaforme aeree moderne. Sensori difettosi, cablaggi consumati o relè bruciati possono causare blocchi di sicurezza che fermano la macchina.",
      "Nel nostro catalogo trovi tutti i ricambi elettrici originali e compatibili premium per Genie, JLG, Haulotte e tutti i principali brand. Ogni componente è testato prima della spedizione.",
    ],
  },
  filtri: {
    title: "Filtri",
    description:
      "Filtri olio, gasolio, aria e idraulici per piattaforme aeree e mezzi di sollevamento.",
    count: 386,
    seoText: [
      "Cambiare i filtri ai tagliandi previsti è la prima regola per allungare la vita di una piattaforma aerea. In Ecatura trovi filtri originali e alternativi premium con compatibilità verificata.",
      "Ogni filtro ha una scheda tecnica con la specifica di micron, portata e modelli compatibili. Spedizione 24/48h e disponibilità stock in tempo reale.",
    ],
  },
  "joystick-scatole-di-controllo": {
    title: "Joystick e scatole di controllo",
    description:
      "Joystick, scatole controllo cestello, telecomandi e selettori per piattaforme aeree.",
    count: 234,
    seoText: [
      "Il joystick è una delle parti più sollecitate delle piattaforme aeree. Quando perde precisione o smette di rispondere, il rischio per l'operatore aumenta.",
      "Vendiamo joystick originali Genie, JLG, Haulotte e versioni compatibili premium. Spesso il problema è risolvibile con il solo cavo o la scheda interna: chiamaci, ti aiutiamo a diagnosticare prima di acquistare.",
    ],
  },
  "parti-idrauliche": {
    title: "Parti idrauliche",
    description:
      "Pompe, valvole, cilindri, distributori, raccordi e tubi per impianti idraulici delle piattaforme aeree.",
    count: 2941,
    seoText: [
      "L'impianto idraulico è il sistema che muove tutto: stabilizzatori, brandeggio, sollevamento. Ogni perdita o malfunzionamento può fermare il mezzo.",
      "Abbiamo a magazzino oltre 2.900 ricambi idraulici per le principali marche: pompe, valvole, distributori, cilindri, tubi flessibili e raccordi. Spedizione rapida e supporto tecnico per identificare il pezzo da una foto.",
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const cat = CATEGORIES[slug]
  if (!cat) return { title: "Categoria non trovata" }
  return {
    title: `${cat.title} per piattaforme aeree | ${cat.count}+ ricambi | Ecatura`,
    description: cat.description,
    alternates: { canonical: `/categoria/${slug}` },
    openGraph: {
      title: `${cat.title} per piattaforme aeree | Ecatura`,
      description: cat.description,
    },
  }
}

const sampleProducts = [
  {
    img: "/product-strobe.jpg",
    sku: "EC-STR-2401",
    title: "Lampeggiante stroboscopico LED 12-24V",
    brand: "Universale",
    price: 89.0,
    oldPrice: 119.0,
    inStock: true,
    rating: 4.8,
  },
  {
    img: "/product-joystick.jpg",
    sku: "EC-JOY-GS3084",
    title: "Joystick di controllo per Genie GS-1930",
    brand: "Genie",
    price: 245.0,
    oldPrice: null,
    inStock: true,
    rating: 4.9,
  },
  {
    img: "/product-filter.jpg",
    sku: "EC-FIL-28160",
    title: "Filtro idraulico cartuccia 10µ",
    brand: "JLG",
    price: 32.5,
    oldPrice: 42.0,
    inStock: true,
    rating: 4.7,
  },
  {
    img: "/product-strobe.jpg",
    sku: "EC-BAT-12V100",
    title: "Batteria Trazione 12V 100Ah AGM",
    brand: "Universale",
    price: 199.0,
    oldPrice: 249.0,
    inStock: true,
    rating: 4.6,
  },
  {
    img: "/product-joystick.jpg",
    sku: "EC-VAL-4321",
    title: "Valvola idraulica direzionale Manitou",
    brand: "Manitou",
    price: 178.0,
    oldPrice: null,
    inStock: true,
    rating: 4.8,
  },
  {
    img: "/product-filter.jpg",
    sku: "EC-FIL-AIR-9821",
    title: "Filtro aria motore Skyjack SJ III",
    brand: "Skyjack",
    price: 24.9,
    oldPrice: null,
    inStock: true,
    rating: 4.5,
  },
]

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const cat = CATEGORIES[slug]
  if (!cat) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.title,
    description: cat.description,
    url: `https://ecatura.it/categoria/${slug}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ecatura.it/" },
        { "@type": "ListItem", position: 2, name: "Shop", item: "https://ecatura.it/shop" },
        { "@type": "ListItem", position: 3, name: cat.title },
      ],
    },
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageHero
          eyebrow={`${cat.count}+ ricambi disponibili`}
          title={cat.title}
          description={cat.description}
          breadcrumbs={[
            { label: "Shop", href: "/shop" },
            { label: cat.title },
          ]}
        />

        <div className="mx-auto max-w-7xl px-6 py-10 grid lg:grid-cols-12 gap-8">
          {/* Sidebar quick filters */}
          <aside className="lg:col-span-3 space-y-6">
            <div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Cerca in questa categoria..."
                  className="w-full pl-10 pr-3 py-2.5 rounded-md border border-border bg-background text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="border-b border-border pb-5">
              <h3 className="text-xs uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-primary" />
                Marca compatibile
              </h3>
              <ul className="space-y-1.5">
                {["Genie", "JLG", "Haulotte", "Manitou", "Skyjack", "Snorkel"].map(
                  (b) => (
                    <li key={b}>
                      <label className="flex items-center gap-2 text-sm hover:text-primary cursor-pointer">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-border accent-primary"
                        />
                        {b}
                      </label>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="rounded-lg bg-secondary text-secondary-foreground p-5 bracket-corners relative overflow-hidden">
              <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
              <div className="relative">
                <Truck className="h-6 w-6 text-primary-bright mb-3" />
                <h3 className="font-display text-base font-bold mb-1">
                  Non trovi il pezzo?
                </h3>
                <p className="text-xs text-on-dark mb-4">
                  Mandaci foto o codice. Te lo identifichiamo entro 2 ore.
                </p>
                <Link
                  href="/richiedi-preventivo"
                  className="block text-center py-2.5 rounded-md bg-primary-bright text-primary-foreground text-sm font-bold hover:bg-white hover:text-primary transition-colors"
                >
                  Richiedi preventivo
                </Link>
              </div>
            </div>
          </aside>

          {/* Products */}
          <section className="lg:col-span-9" aria-label="Prodotti della categoria">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{cat.count}</span>{" "}
                articoli in {cat.title.toLowerCase()}
              </p>
              <div className="flex items-center gap-3">
                <button className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-md border border-border text-sm">
                  <SlidersHorizontal className="h-4 w-4" /> Filtri
                </button>
                <select
                  aria-label="Ordina per"
                  className="text-sm bg-background border border-border rounded-md px-3 py-2 outline-none cursor-pointer focus:border-primary"
                >
                  <option>Più venduti</option>
                  <option>Novità</option>
                  <option>Prezzo crescente</option>
                  <option>Prezzo decrescente</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sampleProducts.map((p) => (
                <article
                  key={p.sku}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all"
                >
                  <Link
                    href={`/prodotto/${p.sku.toLowerCase()}`}
                    className="block relative aspect-square bg-muted overflow-hidden"
                  >
                    <Image
                      src={p.img}
                      alt={`${p.title} — ricambio ${p.brand}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    {p.oldPrice && (
                      <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-destructive text-destructive-foreground text-xs font-bold">
                        -{Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%
                      </span>
                    )}
                  </Link>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-primary">
                        {p.brand}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {p.sku}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm leading-snug min-h-[2.5rem]">
                      <Link
                        href={`/prodotto/${p.sku.toLowerCase()}`}
                        className="hover:text-primary transition-colors"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-foreground">{p.rating}</span>
                      <span>(124)</span>
                    </div>
                    <div className="flex items-end justify-between mt-3 pt-3 border-t border-border">
                      <div>
                        {p.oldPrice && (
                          <span className="text-xs text-muted-foreground line-through block">
                            €{p.oldPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-lg font-bold font-display">
                          €{p.price.toFixed(2)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors"
                      >
                        Aggiungi
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* SEO long content */}
        <section className="bg-muted/40 py-14 border-t border-border">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              {cat.title} — guida all&apos;acquisto
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {cat.seoText.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link
              href="/contatti"
              className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              Parla con un tecnico
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
