import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { Calendar, Clock, User, ArrowRight, Share2 } from "lucide-react"

type Article = {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  body: { h?: string; p?: string; ul?: string[] }[]
}

const articles: Record<string, Article> = {
  "manutenzione-piattaforma-aerea": {
    slug: "manutenzione-piattaforma-aerea",
    title: "Manutenzione di una piattaforma aerea: la guida completa per il 2026",
    excerpt:
      "Ogni quanto fare i tagliandi, quali ricambi controllare, come prolungare la vita utile della tua piattaforma aerea.",
    category: "Manutenzione",
    author: "Team tecnico Ecatura",
    date: "12 marzo 2026",
    readTime: "8 min",
    image: "/warehouse-parts.jpg",
    body: [
      {
        p: "La manutenzione corretta di una piattaforma aerea non è solo un obbligo normativo (D.Lgs. 81/08): è la differenza tra un mezzo che lavora 8.000 ore senza fermi e uno che ti lascia a piedi nel momento peggiore. In questa guida ti spieghiamo cosa controllare, quando, e quali ricambi tenere sempre a magazzino.",
      },
      {
        h: "1. La normativa: cosa dice la legge italiana",
      },
      {
        p: "Le piattaforme di lavoro elevabili (PLE) rientrano nelle attrezzature soggette a verifica periodica annuale (Allegato VII del D.Lgs. 81/08). Il proprietario è responsabile di:",
      },
      {
        ul: [
          "Manutenzione ordinaria secondo manuale d'uso del costruttore",
          "Verifiche periodiche annuali (INAIL o organismi abilitati)",
          "Conservazione del registro di controllo del mezzo",
          "Formazione operatori (corso PLE 8 o 10 ore secondo Accordo Stato-Regioni)",
        ],
      },
      {
        h: "2. Manutenzione ordinaria: cosa controllare ogni 250 ore",
      },
      {
        p: "Ogni 250 ore di lavoro (o trimestralmente per mezzi a uso intensivo) andrebbero controllati e/o sostituiti i seguenti componenti:",
      },
      {
        ul: [
          "Filtro olio idraulico (Genie 28160GT, JLG 4641957, Haulotte 2440316)",
          "Filtro olio motore (per mezzi diesel)",
          "Livello batterie e densità elettrolita",
          "Tenuta di cilindri e raccordi idraulici",
          "Stato di cinghie e cuscinetti delle rotazioni",
        ],
      },
      {
        h: "3. I 5 ricambi che dovresti sempre avere a magazzino",
      },
      {
        p: "Se gestisci una flotta di noleggio o un parco macchine aziendale, questi sono i ricambi che si rompono più frequentemente e per i quali un fermo macchina costa centinaia di euro:",
      },
      {
        ul: [
          "Joystick di comando (mediamente sostituiti ogni 3-4 anni)",
          "Microinterruttori di sicurezza pedana",
          "Filtri olio idraulico e motore",
          "Batterie da trazione (durata 4-6 anni)",
          "Pneumatici pieni o pneumatici poliuretano",
        ],
      },
      {
        h: "4. Quando il ricambio originale conviene",
      },
      {
        p: "Non sempre il ricambio originale OEM è la scelta migliore. Le alternative compatibili certificate (con stessa scheda tecnica e stessi materiali) costano in media il 30-45% in meno e hanno performance equivalenti. Tuttavia, sui componenti elettronici di sicurezza (joystick proporzionali, schede madre, sensori di carico) consigliamo sempre l'originale: la differenza di prezzo non vale il rischio.",
      },
      {
        h: "5. Come ridurre i fermi macchina del 60%",
      },
      {
        p: "Un cliente Ecatura, gestore di 84 piattaforme da noleggio, ha ridotto i fermi non programmati del 62% in 18 mesi adottando 3 azioni:",
      },
      {
        ul: [
          "Stock minimo di ricambi critici sempre disponibile in magazzino",
          "Manutenzione preventiva ogni 200 ore invece che ogni 250",
          "Contratto di assistenza tecnica con risposta H24 (servizio Ecatura Plus)",
        ],
      },
      {
        p: "Vuoi un piano di manutenzione personalizzato per la tua flotta? Contattaci: i nostri tecnici analizzano gratuitamente i tuoi mezzi e ti propongono uno stock dedicato.",
      },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const a = articles[slug]
  if (!a) return { title: "Articolo non trovato" }
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      images: [a.image],
      publishedTime: a.date,
      authors: [a.author],
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const a = articles[slug]
  if (!a) notFound()

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    image: [`https://ecatura.it${a.image}`],
    datePublished: a.date,
    author: { "@type": "Organization", name: a.author },
    publisher: {
      "@type": "Organization",
      name: "Ecatura",
      logo: {
        "@type": "ImageObject",
        url: "https://ecatura.it/ecatura-logo.svg",
      },
    },
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow={a.category}
          title={a.title}
          breadcrumbs={[
            { label: "Blog", href: "/blog" },
            { label: a.title.slice(0, 50) + "…" },
          ]}
        />

        <section className="bg-background py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6">
            {/* Meta */}
            <div className="reveal flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground border-b border-border pb-6 mb-10">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" /> {a.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" /> {a.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {a.readTime} di lettura
              </span>
              <button
                type="button"
                className="ml-auto inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Share2 className="h-4 w-4" /> Condividi
              </button>
            </div>

            {/* Hero image */}
            <div className="reveal-scale relative aspect-[16/9] rounded-lg overflow-hidden border border-border mb-10">
              <Image
                src={a.image || "/placeholder.svg"}
                alt={a.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>

            {/* Body */}
            <article className="space-y-6 text-foreground/85 leading-relaxed text-lg">
              {a.body.map((b, i) => (
                <div key={i} className="reveal" data-delay={`${i * 40}`}>
                  {b.h && (
                    <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight text-foreground mt-10 mb-3 flex items-baseline gap-3">
                      <span className="inline-block h-2 w-2 bg-primary rounded-[2px] shrink-0" aria-hidden="true" />
                      {b.h}
                    </h2>
                  )}
                  {b.p && <p>{b.p}</p>}
                  {b.ul && (
                    <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                      {b.ul.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>

            {/* CTA finale */}
            <div className="reveal mt-14 p-8 rounded-lg bg-secondary text-secondary-foreground relative overflow-hidden bracket-corners">
              <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden="true" />
              <div className="relative">
                <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                  Hai bisogno di ricambi per la tua piattaforma?
                  <span className="brand-dot-lg" aria-hidden="true" />
                </h3>
                <p className="mt-3 text-on-dark max-w-xl">
                  Oltre 15.000 ricambi disponibili a magazzino, spedizione 24/48h e
                  supporto tecnico dedicato.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/shop"
                    className="hover-shift inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
                  >
                    Esplora il catalogo
                    <ArrowRight className="h-4 w-4 shift" />
                  </Link>
                  <Link
                    href="/richiedi-preventivo"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-white/30 text-secondary-foreground font-bold hover:border-primary-bright hover:text-primary-bright transition-colors"
                  >
                    Richiedi preventivo
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground link-underline"
              >
                ← Torna al blog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  )
}
