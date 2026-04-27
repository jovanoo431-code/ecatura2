import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { Flame, ShoppingCart, Truck, Clock, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Offerte e promozioni — Sconti su ricambi piattaforme aeree",
  description:
    "Sconti fino al 76% su ricambi originali e compatibili Genie, JLG, Haulotte, Manitou, Skyjack. Stock limitato, spedizione 24/48h.",
  alternates: { canonical: "/offerte" },
}

const offers = [
  { sku: "GE-231931GT", title: "Luce stroboscopica GENIE", brand: "Genie", image: "/product-strobe.jpg", price: 21.2, oldPrice: 87.44, discount: 76 },
  { sku: "GE-39542", title: "Molla a gas Genie", brand: "Genie", image: "/product-filter.jpg", price: 9.9, oldPrice: 13.68, discount: 28 },
  { sku: "JLG-1001-110", title: "Joystick controllo proporzionale JLG", brand: "JLG", image: "/product-joystick.jpg", price: 289, oldPrice: 349, discount: 17 },
  { sku: "HAU-2424A", title: "Filtro idraulico alta pressione Haulotte", brand: "Haulotte", image: "/product-filter.jpg", price: 42.8, oldPrice: 58, discount: 26 },
  { sku: "MAN-5562", title: "Filtro olio motore Manitou", brand: "Manitou", image: "/product-filter.jpg", price: 18.5, oldPrice: 32, discount: 42 },
  { sku: "SKY-110210", title: "Pneumatico pieno 16x5 Skyjack", brand: "Skyjack", image: "/product-strobe.jpg", price: 89, oldPrice: 119, discount: 25 },
  { sku: "GE-72957", title: "Microinterruttore Genie", brand: "Genie", image: "/product-joystick.jpg", price: 14.9, oldPrice: 28, discount: 47 },
  { sku: "JLG-7028698", title: "Pompa idraulica JLG", brand: "JLG", image: "/product-strobe.jpg", price: 459, oldPrice: 580, discount: 21 },
]

function fp(p: number) {
  return p.toLocaleString("it-IT", { style: "currency", currency: "EUR" })
}

export default function OffertePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Offerte del momento"
          title="Sconti fino al 76% su ricambi selezionati"
          description="Disponibilità limitata, fino a esaurimento scorte. Spedizione in 24/48h e garanzia 12-24 mesi su tutti i prodotti."
          breadcrumbs={[{ label: "Offerte" }]}
        />

        {/* Banner urgenza */}
        <section className="bg-destructive/10 border-b border-destructive/20">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center gap-2 font-semibold text-destructive">
              <Flame className="h-4 w-4" />
              Offerte aggiornate ogni settimana
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <Clock className="h-4 w-4 text-primary" />
              Stock reale aggiornato in tempo reale
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <Truck className="h-4 w-4 text-primary" />
              Spedizione gratuita sopra 350 €
            </div>
          </div>
        </section>

        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {offers.map((p, i) => (
                <article
                  key={p.sku}
                  className="reveal card-hover group relative bg-card border border-border rounded-lg overflow-hidden flex flex-col"
                  data-delay={`${(i % 4) * 80}`}
                >
                  <Link
                    href={`/prodotto/${p.sku.toLowerCase()}`}
                    className="relative aspect-square bg-muted overflow-hidden block"
                  >
                    <Image
                      src={p.image || "/placeholder.svg"}
                      alt={`${p.title} - cod. ${p.sku}`}
                      fill
                      className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-1 rounded-sm bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider">
                        -{p.discount}%
                      </span>
                      <span className="px-2.5 py-1 rounded-sm bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                        In stock
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                      {p.brand}
                    </div>
                    <Link
                      href={`/prodotto/${p.sku.toLowerCase()}`}
                      className="block mt-1"
                    >
                      <h3 className="font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                        {p.title}
                      </h3>
                    </Link>
                    <div className="mt-1 text-xs text-muted-foreground font-mono">
                      Cod. {p.sku}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-foreground">
                        {fp(p.price)}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {fp(p.oldPrice)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-secondary-foreground font-semibold text-sm rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Aggiungi al carrello
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 reveal text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-md bg-secondary text-secondary-foreground font-bold hover:bg-secondary/90 transition-colors"
              >
                Vedi tutto il catalogo (15.000+ ricambi)
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
