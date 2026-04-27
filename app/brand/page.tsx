import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Brand piattaforme aeree — Genie, JLG, Haulotte, Manitou, Skyjack",
  description:
    "Ricambi originali e compatibili per i principali brand di piattaforme aeree. Catalogo completo Genie, JLG, Haulotte, Manitou, Skyjack, Snorkel, Niftylift.",
  alternates: { canonical: "/brand" },
}

const brands = [
  {
    slug: "genie",
    name: "Genie",
    desc: "Specialisti GS, Z, S, GR — pantografo, articolate e telescopiche",
    count: 4280,
    image: "/platform-scissor.jpg",
  },
  {
    slug: "jlg",
    name: "JLG",
    desc: "Catalogo completo serie 600S, 800S, 1932E, E300, Toucan",
    count: 3140,
    image: "/platform-articulated.jpg",
  },
  {
    slug: "haulotte",
    name: "Haulotte",
    desc: "Compact, HA, H, Star e Optimum — idraulica e schede PEC",
    count: 2680,
    image: "/platform-articulated.jpg",
  },
  {
    slug: "manitou",
    name: "Manitou",
    desc: "150/170/200 ATJ + linea telescopici MT, MLT, MRT",
    count: 1920,
    image: "/platform-telescopic.jpg",
  },
  {
    slug: "skyjack",
    name: "Skyjack",
    desc: "SJIII, SJ12, SJ16, SJ40T — verticali e telescopiche",
    count: 1640,
    image: "/platform-vertical.jpg",
  },
  {
    slug: "snorkel",
    name: "Snorkel",
    desc: "Pantografo, telescopiche e mast — tutto il catalogo",
    count: 720,
    image: "/platform-scissor.jpg",
  },
]

export default function BrandIndexPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Brand"
          title="Tutti i brand di piattaforme aeree"
          description="Ricambi originali OEM o alternative testate per le principali marche di piattaforme aeree. Oltre 15.000 referenze a magazzino, spedizione 24/48h."
          breadcrumbs={[{ label: "Brand" }]}
        />

        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {brands.map((b, i) => (
                <Link
                  key={b.slug}
                  href={`/brand/${b.slug}`}
                  className="reveal card-hover group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all"
                  data-delay={`${(i % 3) * 80}`}
                >
                  <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                    <Image
                      src={b.image || "/placeholder.svg"}
                      alt={`Piattaforma ${b.name}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent" />
                    <div className="absolute bottom-3 left-4 text-secondary-foreground text-xs font-mono">
                      {b.count.toLocaleString("it-IT")}+ ricambi
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-2xl font-bold text-foreground leading-tight">
                      {b.name}
                      <span className="brand-dot ml-1" aria-hidden="true" />
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {b.desc}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      Esplora ricambi {b.name}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
