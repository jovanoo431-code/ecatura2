import Link from "next/link"
import { ArrowRight, Flame } from "lucide-react"
import { ProductCard, type Product } from "@/components/product-card"
import { Section } from "@/components/layout/section"

const products: Product[] = [
  {
    sku: "GE-231931GT",
    title: "Luce stroboscopica GENIE",
    brand: "Genie",
    image: "/product-strobe.jpg",
    price: 21.2,
    oldPrice: 87.44,
    discount: 76,
    stock: "in",
    href: "/prodotto/ge-231931gt-luce-stroboscopica-genie/",
  },
  {
    sku: "GE-39542",
    title: "Molla a gas Genie",
    brand: "Genie",
    image: "/product-filter.jpg",
    price: 9.9,
    oldPrice: 13.68,
    discount: 28,
    stock: "in",
    href: "/prodotto/ge-39542-molla-a-gas-genie/",
  },
  {
    sku: "JLG-1001-110",
    title: "Joystick controllo proporzionale JLG",
    brand: "JLG",
    image: "/product-joystick.jpg",
    price: 289.0,
    oldPrice: 349.0,
    discount: 17,
    stock: "low",
    href: "#",
  },
  {
    sku: "HAU-2424A",
    title: "Filtro idraulico alta pressione Haulotte",
    brand: "Haulotte",
    image: "/product-filter.jpg",
    price: 42.8,
    oldPrice: 58.0,
    discount: 26,
    stock: "in",
    href: "#",
  },
]

export function FeaturedProducts() {
  return (
    <Section
      aria-labelledby="offerte-title"
      tone="default"
      padding="lg"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="section-num mb-4">
            <span>03</span>
            <Flame className="h-3.5 w-3.5 ml-1" aria-hidden="true" />
            Offerte del momento
          </div>
          <h2 id="offerte-title" className="text-display-lg font-display font-bold text-balance">
            Sconti fino al 76% su ricambi selezionati
            <span className="brand-dot-lg" aria-hidden="true" />
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty leading-relaxed max-w-xl">
            Disponibilità limitata, fino a esaurimento scorte. Spedizione in 24/48h su
            tutti gli ordini.
          </p>
        </div>
        <Link
          href="/offerte"
          className="hover-shift inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-sm whitespace-nowrap self-start md:self-end transition-colors"
        >
          Tutte le offerte
          <ArrowRight className="h-4 w-4 shift" aria-hidden="true" />
        </Link>
      </div>

      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((p, i) => (
          <li key={p.sku}>
            <ProductCard product={p} index={i} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
