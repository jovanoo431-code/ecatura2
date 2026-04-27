import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import {
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Lock,
  Tag,
  ArrowRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Il tuo carrello",
  description:
    "Rivedi i ricambi nel carrello e procedi al checkout sicuro Ecatura.",
  alternates: { canonical: "/carrello" },
  robots: { index: false, follow: false },
}

const cartItems = [
  {
    sku: "GE-231931GT",
    title: "Luce stroboscopica GENIE",
    brand: "Genie",
    image: "/product-strobe.jpg",
    qty: 2,
    price: 21.2,
  },
  {
    sku: "GE-39542",
    title: "Molla a gas Genie",
    brand: "Genie",
    image: "/product-filter.jpg",
    qty: 1,
    price: 9.9,
  },
  {
    sku: "JLG-1001-110",
    title: "Joystick controllo proporzionale JLG",
    brand: "JLG",
    image: "/product-joystick.jpg",
    qty: 1,
    price: 289.0,
  },
]

function formatPrice(p: number) {
  return p.toLocaleString("it-IT", { style: "currency", currency: "EUR" })
}

export default function CarrelloPage() {
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = subtotal >= 350 ? 0 : 12.9
  const tax = subtotal * 0.22
  const total = subtotal + shipping + tax

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Carrello"
          title="Rivedi il tuo ordine"
          description="Verifica i prodotti selezionati. Spedizione gratuita per ordini superiori a 350 €."
          breadcrumbs={[{ label: "Carrello" }]}
        />

        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10">
            {/* Items list */}
            <div className="lg:col-span-8 space-y-3">
              {cartItems.map((item, i) => (
                <article
                  key={item.sku}
                  className="reveal flex gap-5 p-5 rounded-lg border border-border bg-card"
                  data-delay={`${i * 70}`}
                >
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-md bg-muted overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-contain p-3"
                      sizes="128px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                      {item.brand}
                    </div>
                    <h3 className="font-semibold text-foreground leading-snug mt-0.5">
                      {item.title}
                    </h3>
                    <div className="text-xs text-muted-foreground font-mono mt-1">
                      Cod. {item.sku}
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Disponibile — Spedizione 24/48h
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
                      <div className="inline-flex items-center border border-border rounded-md overflow-hidden">
                        <button
                          type="button"
                          aria-label="Diminuisci quantità"
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-12 text-center font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumenta quantità"
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-foreground">
                          {formatPrice(item.price * item.qty)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {formatPrice(item.price)} cad.
                        </div>
                      </div>

                      <button
                        type="button"
                        className="text-sm text-muted-foreground hover:text-destructive inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                        Rimuovi
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              <div className="mt-6 flex items-center justify-between">
                <Link
                  href="/shop"
                  className="text-sm font-semibold text-foreground link-underline"
                >
                  ← Continua lo shopping
                </Link>
                <button
                  type="button"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Aggiorna carrello
                </button>
              </div>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="reveal-right rounded-lg border border-border bg-card p-6 lg:sticky lg:top-32">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  Riepilogo ordine
                  <span className="brand-dot" aria-hidden="true" />
                </h2>

                <div className="mt-5 space-y-2.5 text-sm border-y border-border py-5">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Subtotale ({cartItems.length} articoli)
                    </span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Spedizione</span>
                    <span className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-emerald-600">Gratuita</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IVA 22%</span>
                    <span className="font-semibold">{formatPrice(tax)}</span>
                  </div>
                </div>

                <div className="mt-5 flex justify-between items-baseline">
                  <span className="font-semibold text-foreground">Totale</span>
                  <span className="font-display text-3xl font-bold text-foreground">
                    {formatPrice(total)}
                  </span>
                </div>

                {/* Coupon */}
                <div className="mt-5 p-4 rounded-md bg-muted">
                  <label
                    htmlFor="coupon"
                    className="flex items-center gap-2 text-xs font-semibold text-foreground uppercase tracking-wider mb-2"
                  >
                    <Tag className="h-3.5 w-3.5" />
                    Codice sconto
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="coupon"
                      type="text"
                      placeholder="Inserisci codice"
                      className="flex-1 px-3 py-2 text-sm rounded-md bg-background border border-border focus:border-primary outline-none"
                    />
                    <button
                      type="button"
                      className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors"
                    >
                      Applica
                    </button>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-4 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                >
                  <Lock className="h-4 w-4" />
                  Procedi al checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <ul className="mt-5 space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Truck className="h-3.5 w-3.5 text-primary" />
                    Spedizione gratis sopra 350€
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    Reso entro 14 giorni
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-primary" />
                    Pagamento sicuro SSL
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
