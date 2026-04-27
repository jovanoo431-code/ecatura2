import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { FeaturedProducts } from "@/components/featured-products"
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Headphones,
  ArrowRight,
} from "lucide-react"

type BrandData = {
  slug: string
  name: string
  tagline: string
  description: string
  catalogCount: number
  topModels: string[]
  hero: string
  highlights: { title: string; desc: string }[]
}

const brands: Record<string, BrandData> = {
  genie: {
    slug: "genie",
    name: "Genie",
    tagline: "Ricambi originali e compatibili Genie",
    description:
      "Da oltre 17 anni forniamo ricambi per tutta la gamma Genie: piattaforme a pantografo GS, telescopiche S, articolate Z e verticali GR/QS/IWP. Disponibilità immediata di filtri, batterie, joystick, pompe idrauliche e ricambistica elettrica.",
    catalogCount: 4280,
    topModels: ["GS-1930", "GS-2632", "GS-3246", "Z-45/25", "S-65", "S-85", "Z-60/34", "GR-15"],
    hero: "/platform-scissor.jpg",
    highlights: [
      { title: "Codici originali Genie", desc: "Lavoriamo con part number ufficiali (es. 28160GT, 39542)" },
      { title: "Spedizione H24", desc: "Per emergenze su flotta noleggio attiviamo trasporto urgente" },
      { title: "Schede tecniche complete", desc: "Documentazione PDF e diagrammi esplosi per ogni ricambio" },
    ],
  },
  jlg: {
    slug: "jlg",
    name: "JLG",
    tagline: "Ricambi JLG per piattaforme aeree",
    description:
      "Catalogo completo per piattaforme JLG: telescopiche serie 600S/660SJ/800S, articolate E300/E400/E450, scissor 1932E/2032E/2632E e verticali Toucan. Pezzi originali e alternative testate dai nostri tecnici.",
    catalogCount: 3140,
    topModels: ["1932E", "2632E", "660SJ", "800S", "E300AJP", "M450AJ", "Toucan 10E", "450A"],
    hero: "/platform-articulated.jpg",
    highlights: [
      { title: "Compatibilità garantita", desc: "Ricerca per part number JLG (es. 1001129093, 4922077)" },
      { title: "Joystick e schede", desc: "Specialisti in elettronica di controllo JLG e ricambi rari" },
      { title: "Garanzia 12-24 mesi", desc: "Su tutti i ricambi originali e alternativi certificati" },
    ],
  },
  haulotte: {
    slug: "haulotte",
    name: "Haulotte",
    tagline: "Ricambi Haulotte originali e compatibili",
    description:
      "Piattaforme Haulotte Compact, HA, H, Star e Optimum: forniamo ricambi idraulici, elettrici e strutturali per l'intera gamma. Collaboriamo direttamente con il network Haulotte per pezzi su ordinazione.",
    catalogCount: 2680,
    topModels: ["Compact 8", "Compact 10", "HA15IP", "HA20PX", "Optimum 8", "Star 6", "H18SX", "HA12IP"],
    hero: "/platform-articulated.jpg",
    highlights: [
      { title: "Centraline e valvole", desc: "Specializzati in idraulica Haulotte Group" },
      { title: "Ricambi PEC", desc: "Schede elettroniche PEC e moduli MIC disponibili" },
      { title: "Documentazione tecnica", desc: "Manuali d'uso e schemi elettrici scaricabili" },
    ],
  },
  manitou: {
    slug: "manitou",
    name: "Manitou",
    tagline: "Ricambi Manitou per piattaforme e telescopici",
    description:
      "Per Manitou MT, MLT, MRT e linea piattaforme aeree 150/170/200ATJ. Forniamo ricambi originali e compatibili dalla rete distributiva ufficiale e da fornitori certificati.",
    catalogCount: 1920,
    topModels: ["150 ATJ", "180 ATJ", "200 ATJ", "MT 1840", "MRT 2150", "MT 932", "MLT 634", "260 TJ+"],
    hero: "/platform-telescopic.jpg",
    highlights: [
      { title: "Ricambi specifici telescopici", desc: "Anche per linea MT, MLT, MRT con braccio telescopico" },
      { title: "Filtri e oli", desc: "Filtri originali Manitou e oli idraulici certificati" },
      { title: "Cilindri e martinetti", desc: "Riparazione e fornitura di ricambi idraulici Manitou" },
    ],
  },
  skyjack: {
    slug: "skyjack",
    name: "Skyjack",
    tagline: "Ricambi Skyjack per piattaforme verticali",
    description:
      "Catalogo dedicato Skyjack SJIII, SJ12, SJ16, SJ45 e telescopiche SJ40T. Disponibilità immediata su componenti elettrici, idraulici e di sicurezza.",
    catalogCount: 1640,
    topModels: ["SJIII 3219", "SJIII 4626", "SJIII 6832", "SJ12", "SJ16", "SJ40T", "SJ45T", "SJ85AJ"],
    hero: "/platform-vertical.jpg",
    highlights: [
      { title: "Componenti EcoTrak", desc: "Ricambi specifici per la trasmissione elettrica EcoTrak" },
      { title: "Centraline ELE-Volt", desc: "Schede e moduli elettronici Skyjack disponibili" },
      { title: "Pneumatici e ruote", desc: "Piene e in poliuretano per tutta la gamma SJ" },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(brands).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const brand = brands[slug]
  if (!brand) return { title: "Brand non trovato" }
  return {
    title: `Ricambi ${brand.name} originali e compatibili`,
    description: `${brand.description.slice(0, 155)}`,
    alternates: { canonical: `/brand/${brand.slug}` },
    openGraph: {
      title: `Ricambi ${brand.name} | Ecatura`,
      description: brand.description,
      images: [brand.hero],
    },
  }
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const brand = brands[slug]
  if (!brand) notFound()

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ecatura.it/" },
      { "@type": "ListItem", position: 2, name: "Brand", item: "https://ecatura.it/brand" },
      { "@type": "ListItem", position: 3, name: brand.name, item: `https://ecatura.it/brand/${brand.slug}` },
    ],
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow={`Ricambi ${brand.name}`}
          title={brand.tagline}
          description={brand.description}
          breadcrumbs={[
            { label: "Brand", href: "/shop" },
            { label: brand.name },
          ]}
        />

        {/* Quick stats */}
        <section className="bg-secondary text-secondary-foreground border-b border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            <div className="reveal">
              <div className="font-display text-3xl font-bold text-primary-bright tabular-nums">
                {brand.catalogCount.toLocaleString("it-IT")}+
              </div>
              <div className="text-xs text-on-dark-muted mt-2 uppercase tracking-[0.18em]">
                Ricambi {brand.name}
              </div>
            </div>
            <div className="reveal" data-delay="80">
              <div className="font-display text-3xl font-bold text-primary-bright">24/48h</div>
              <div className="text-xs text-on-dark-muted mt-2 uppercase tracking-[0.18em]">
                Spedizione Italia
              </div>
            </div>
            <div className="reveal" data-delay="160">
              <div className="font-display text-3xl font-bold text-primary-bright">12-24m</div>
              <div className="text-xs text-on-dark-muted mt-2 uppercase tracking-[0.18em]">
                Garanzia
              </div>
            </div>
            <div className="reveal" data-delay="240">
              <div className="font-display text-3xl font-bold text-primary-bright">17+</div>
              <div className="text-xs text-on-dark-muted mt-2 uppercase tracking-[0.18em]">
                Anni esperienza
              </div>
            </div>
          </div>
        </section>

        {/* Top modelli */}
        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 reveal-left">
              <span className="eyebrow mb-3">Modelli più richiesti</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Hai un {brand.name}? Trova subito i ricambi compatibili
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Selezioniamo solo ricambi originali OEM o alternative equivalenti
                testate dai nostri tecnici prima dell'invio.
              </p>
              <div className="mt-6 relative aspect-[4/3] rounded-lg overflow-hidden border border-border">
                <Image
                  src={brand.hero || "/placeholder.svg"}
                  alt={`Piattaforma aerea ${brand.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 reveal-right">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {brand.topModels.map((m, i) => (
                  <Link
                    key={m}
                    href={`/shop?brand=${brand.slug}&model=${encodeURIComponent(m)}`}
                    className="reveal card-hover group p-4 rounded-lg border border-border bg-card hover:border-primary text-center"
                    data-delay={`${(i % 3) * 60}`}
                  >
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {brand.name}
                    </div>
                    <div className="font-display text-lg font-bold text-foreground mt-1 group-hover:text-primary transition-colors">
                      {m}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                {brand.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="reveal p-5 rounded-lg bg-muted/50 border border-border"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary mb-3" />
                    <div className="font-semibold text-foreground text-sm leading-tight">
                      {h.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                      {h.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Garanzie / value props */}
        <section className="bg-muted/40 py-16">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ShieldCheck, t: "Qualità certificata", d: "Solo ricambi OEM o equivalenti testati" },
              { icon: Truck, t: "Logistica veloce", d: "24/48h in Italia, H24 per emergenze" },
              { icon: Headphones, t: "Tecnici dedicati", d: "Parli con chi conosce le piattaforme" },
              { icon: CheckCircle2, t: "Reso 14 giorni", d: "Reso semplice se hai sbagliato l'acquisto" },
            ].map(({ icon: Icon, t, d }, i) => (
              <div
                key={t}
                className="reveal flex items-start gap-3"
                data-delay={`${i * 70}`}
              >
                <div className="shrink-0 h-10 w-10 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{t}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {d}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <FeaturedProducts />

        {/* CTA finale */}
        <section className="bg-secondary text-secondary-foreground py-20 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-primary-bright/15 blur-3xl pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <h2 className="reveal font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Non trovi il ricambio {brand.name}?
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="reveal mt-5 text-on-dark text-lg leading-relaxed" data-delay="100">
              Inviaci il codice del pezzo o la foto della targhetta del mezzo: lo
              troviamo noi, anche se è fuori produzione.
            </p>
            <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3" data-delay="180">
              <Link
                href="/richiedi-preventivo"
                className="hover-shift inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
              >
                Richiedi preventivo gratuito
                <ArrowRight className="h-4 w-4 shift" />
              </Link>
              <a
                href="tel:+393533296926"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border-2 border-white/30 text-secondary-foreground font-bold hover:border-primary-bright hover:text-primary-bright transition-colors"
              >
                Chiama: +39 353 3296 926
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  )
}
