import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { ArrowRight, Search } from "lucide-react"

export const metadata: Metadata = {
  title: "Cerca per modello — Trova ricambi compatibili",
  description:
    "Trova subito i ricambi compatibili con la tua piattaforma aerea. Cerca per tipo di mezzo, brand o codice produttore.",
  alternates: { canonical: "/cerca-per-modello" },
}

const types = [
  {
    label: "Piattaforme a pantografo",
    image: "/platform-scissor.jpg",
    desc: "Sollevamento verticale per interni e cantieri",
    href: "/shop?type=pantografo",
  },
  {
    label: "Piattaforme a braccio articolato",
    image: "/platform-articulated.jpg",
    desc: "Versatilità per spazi complessi e angoli",
    href: "/shop?type=articolato",
  },
  {
    label: "Piattaforme a colonna",
    image: "/platform-vertical.jpg",
    desc: "Compatte e leggere per ambienti ridotti",
    href: "/shop?type=colonna",
  },
  {
    label: "Piattaforme a braccio telescopico",
    image: "/platform-telescopic.jpg",
    desc: "Massima portata e raggio di azione",
    href: "/shop?type=telescopico",
  },
]

const brands = [
  { name: "Genie", slug: "genie" },
  { name: "JLG", slug: "jlg" },
  { name: "Haulotte", slug: "haulotte" },
  { name: "Manitou", slug: "manitou" },
  { name: "Skyjack", slug: "skyjack" },
  { name: "Snorkel", slug: "snorkel" },
  { name: "Niftylift", slug: "niftylift" },
  { name: "Dingli", slug: "dingli" },
]

export default function CercaPerModelloPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Cerca per modello"
          title="Trova subito i ricambi compatibili"
          description="Tre modi per identificare il ricambio giusto: per tipo di mezzo, per brand, o cercando direttamente il codice produttore stampigliato sulla targhetta."
          breadcrumbs={[{ label: "Cerca per modello" }]}
        />

        {/* Big search */}
        <section className="bg-background py-16">
          <div className="mx-auto max-w-4xl px-6">
            <div className="reveal rounded-lg border-2 border-primary/30 bg-card p-8 md:p-10">
              <span className="eyebrow mb-3">1. Cerca per codice</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                Hai il codice del ricambio?
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
              <p className="mt-3 text-muted-foreground text-sm">
                Inserisci il part number stampigliato sul vecchio pezzo o sul manuale
                d'uso (es. <span className="font-mono text-foreground">28160GT</span>,{" "}
                <span className="font-mono text-foreground">1001129093</span>,{" "}
                <span className="font-mono text-foreground">2440316</span>).
              </p>
              <form
                action="/shop"
                role="search"
                className="mt-5 flex flex-col sm:flex-row gap-2"
              >
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="search"
                    name="s"
                    placeholder="Codice produttore, modello o descrizione"
                    className="w-full pl-12 pr-4 py-4 rounded-md bg-muted/40 border-2 border-transparent focus:border-primary focus:bg-background outline-none text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-bold rounded-md hover:bg-primary/90 transition-colors text-base whitespace-nowrap"
                >
                  Cerca ricambio
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Per tipo */}
        <section className="bg-muted/40 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="eyebrow mb-3">2. Cerca per tipo di mezzo</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Che piattaforma hai?
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {types.map((t, i) => (
                <Link
                  key={t.label}
                  href={t.href}
                  className="reveal card-hover group bg-background rounded-lg overflow-hidden border border-border hover:border-primary transition-all"
                  data-delay={`${i * 90}`}
                >
                  <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                    <Image
                      src={t.image || "/placeholder.svg"}
                      alt={t.label}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg leading-tight">
                      {t.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{t.desc}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      Vai ai ricambi
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Per brand */}
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="eyebrow mb-3">3. Cerca per brand</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Scegli il produttore
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {brands.map((b, i) => (
                <Link
                  key={b.slug}
                  href={`/brand/${b.slug}`}
                  className="reveal card-hover group flex flex-col items-center justify-center p-5 rounded-lg border border-border bg-card hover:border-primary transition-all aspect-square"
                  data-delay={`${(i % 4) * 70}`}
                >
                  <span className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {b.name}
                  </span>
                  <span className="brand-dot mt-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Aiuto */}
        <section className="bg-secondary text-secondary-foreground py-16 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
              Non riesci a identificare il ricambio?
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-3 text-on-dark">
              Inviaci una foto del pezzo o del numero di matricola del mezzo: i nostri
              tecnici ti rispondono entro 2 ore lavorative con il ricambio corretto.
            </p>
            <Link
              href="/richiedi-preventivo"
              className="hover-shift mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
            >
              Richiedi preventivo gratuito
              <ArrowRight className="h-4 w-4 shift" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
