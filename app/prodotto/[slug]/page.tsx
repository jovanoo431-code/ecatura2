import type { Metadata } from "next"
import Link from "next/link"
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Phone,
  MessageCircle,
  Check,
  ChevronRight,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { Section } from "@/components/layout/section"
import { ProductCard, type Product } from "@/components/product-card"
import { CopyableSku } from "@/components/copyable-sku"
import { ProductGallery } from "@/components/product/product-gallery"
import { BuyBox } from "@/components/product/buy-box"
import { StickyMobileCta } from "@/components/product/sticky-cta"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbList, product as productLd, SITE_URL } from "@/lib/structured-data"

// Mocked DB
const PRODUCTS: Record<
  string,
  {
    title: string
    sku: string
    mpn: string
    brand: string
    category: string
    categorySlug: string
    price: number
    oldPrice?: number
    rating: number
    reviewCount: number
    inStock: boolean
    stockCount: number
    images: string[]
    shortDesc: string
    description: string
    specs: { label: string; value: string }[]
    compat: string[]
  }
> = {
  "ec-joy-gs3084": {
    title: "Joystick di controllo per Genie GS-1930 / GS-2032",
    sku: "EC-JOY-GS3084",
    mpn: "GE-3084-A",
    brand: "Genie",
    category: "Joystick e scatole controllo",
    categorySlug: "joystick-scatole-di-controllo",
    price: 245.0,
    oldPrice: 289.0,
    rating: 4.9,
    reviewCount: 87,
    inStock: true,
    stockCount: 14,
    images: ["/product-joystick.jpg", "/product-strobe.jpg", "/product-filter.jpg"],
    shortDesc:
      "Joystick di controllo proporzionale a 2 assi, certificato e compatibile con piattaforme verticali Genie GS-1930, GS-2032 e GS-2632.",
    description:
      "Joystick proporzionale ad alta precisione progettato per piattaforme verticali Genie. Costruzione robusta con manopola ergonomica, gommatura antiscivolo e pulsante uomo morto integrato. Cablaggio plug-and-play con connettore standard Genie. Resistente a polvere e umidità (IP65) per uso continuativo in cantiere.",
    specs: [
      { label: "Codice produttore (MPN)", value: "GE-3084-A" },
      { label: "Tipo", value: "Joystick proporzionale 2 assi" },
      { label: "Tensione", value: "12-24V DC" },
      { label: "Grado IP", value: "IP65" },
      { label: "Connettore", value: "Standard Genie 6-pin" },
      { label: "Garanzia", value: "12 mesi" },
    ],
    compat: ["Genie GS-1930", "Genie GS-2032", "Genie GS-2632", "Genie GS-3232"],
  },
}

// Demo related products (in production: pulled by category/brand)
const RELATED: Product[] = [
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
    href: "/prodotto/jlg-1001-110",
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
    href: "/prodotto/hau-2424a",
  },
]

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <div className="inline-flex items-center" role="img" aria-label={label}>
      <span className="sr-only">{label}</span>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={
              i < Math.floor(value)
                ? "h-4 w-4 fill-warning text-warning"
                : "h-4 w-4 fill-border text-border"
            }
          >
            <path d="M10 1.5l2.6 5.3 5.9.8-4.3 4.2 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.6l5.9-.8L10 1.5z" />
          </svg>
        ))}
      </span>
    </div>
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = PRODUCTS[slug] ?? Object.values(PRODUCTS)[0]
  return {
    title: `${p.title} | ${p.sku} | Ecatura`,
    description: `${p.shortDesc} Disponibile subito, spedizione 24/48h. Prezzo €${p.price.toFixed(2)} +IVA.`,
    alternates: { canonical: `/prodotto/${slug}` },
    openGraph: {
      title: p.title,
      description: p.shortDesc,
      images: [p.images[0]],
    },
  }
}

export default async function ProdottoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const p = PRODUCTS[slug] ?? Object.values(PRODUCTS)[0]

  const stockKey: "in" | "out" = p.inStock ? "in" : "out"
  const discount =
    p.oldPrice && p.oldPrice > p.price
      ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
      : undefined

  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-background pb-20 lg:pb-0">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="border-b border-border bg-muted/30">
          <ol className="mx-auto max-w-7xl px-4 md:px-6 py-3 flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" aria-hidden="true" />
            <li>
              <Link href="/shop" className="hover:text-primary transition-colors">
                Shop
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" aria-hidden="true" />
            <li>
              <Link
                href={`/categoria/${p.categorySlug}`}
                className="hover:text-primary transition-colors"
              >
                {p.category}
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" aria-hidden="true" />
            <li
              aria-current="page"
              className="text-foreground font-medium truncate max-w-[200px] md:max-w-none"
            >
              {p.title}
            </li>
          </ol>
        </nav>

        {/* Product main */}
        <Section padding="md" tone="default" containerClassName="grid lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery title={p.title} images={p.images} discount={discount} />
          </div>

          {/* Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <Link
                href={`/brand/${p.brand.toLowerCase()}`}
                className="text-eyebrow text-primary hover:underline"
              >
                {p.brand}
              </Link>
              <span className="text-muted-foreground/50" aria-hidden="true">
                ·
              </span>
              <CopyableSku sku={p.sku} />
            </div>

            <h1 className="text-display-md font-display font-bold leading-[1.05] text-balance mb-5">
              {p.title}
              <span className="brand-dot-lg" aria-hidden="true" />
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <Stars
                value={p.rating}
                label={`Valutazione ${p.rating} su 5, basata su ${p.reviewCount} recensioni`}
              />
              <span className="text-sm">
                <span className="font-bold tabular-nums">{p.rating}</span>
                <span className="text-muted-foreground">
                  {" "}
                  · {p.reviewCount} recensioni
                </span>
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              {p.shortDesc}
            </p>

            {/* Stock + MPN */}
            <div className="flex items-center gap-4 mb-5 flex-wrap">
              <span
                className={
                  p.inStock
                    ? "stock-in inline-flex items-center text-xs font-semibold uppercase tracking-wider"
                    : "stock-out inline-flex items-center text-xs font-semibold uppercase tracking-wider"
                }
              >
                <span
                  className={
                    p.inStock ? "stock-dot pulse-ring" : "stock-dot"
                  }
                  aria-hidden="true"
                />
                {p.inStock ? `Disponibile · ${p.stockCount} pz` : "Su ordinazione"}
              </span>
              <span className="text-mono-tag text-muted-foreground">
                MPN: {p.mpn}
              </span>
            </div>

            {/* Price */}
            <div className="mb-7 pb-6 border-b border-border">
              <div className="flex items-baseline gap-3 flex-wrap">
                {p.oldPrice && (
                  <span className="text-xl text-muted-foreground line-through tabular-nums">
                    €{p.oldPrice.toFixed(2)}
                  </span>
                )}
                <span className="font-display text-4xl md:text-5xl font-bold tabular-nums">
                  €{p.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">+IVA</span>
              </div>
              <div className="text-mono-tag text-muted-foreground mt-2 tabular-nums">
                IVA inclusa: €{(p.price * 1.22).toFixed(2)}
              </div>
            </div>

            {/* Quantity & CTA (client component) */}
            <BuyBox title={p.title} price={p.price} inStock={p.inStock} />

            {/* Quick contact */}
            <div className="grid grid-cols-2 gap-2 mt-6 mb-6">
              <a
                href="tel:+393533296926"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Chiama
              </a>
              <a
                href="https://wa.me/393533296926"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <ul role="list" className="space-y-3 pt-5 border-t border-border">
              {[
                { Icon: Truck, t: "Spedizione 24/48h", d: "Tracking incluso, gratis sopra €150" },
                { Icon: ShieldCheck, t: "Garanzia 12 mesi", d: "Su tutti i ricambi originali e compatibili" },
                { Icon: RotateCcw, t: "Reso gratuito 14 giorni", d: "Ordini sbagliati? Te lo cambiamo subito" },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon
                    className="h-5 w-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold">{t}</div>
                    <div className="text-xs text-muted-foreground">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Tabs: Description / Specs / Compatibility */}
        <Section padding="md" tone="muted" className="border-t border-border">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <article>
                <div className="section-num mb-3">
                  <span>D1</span>
                  Descrizione tecnica
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-balance">
                  Cosa serve sapere
                </h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  {p.description}
                </p>
              </article>

              <article>
                <div className="section-num mb-3">
                  <span>S1</span>
                  Specifiche
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-balance">
                  Specifiche tecniche
                </h2>
                <div className="rounded-lg border border-border bg-background overflow-hidden">
                  <table className="w-full text-sm">
                    <caption className="sr-only">
                      Specifiche tecniche del ricambio {p.title}
                    </caption>
                    <tbody>
                      {p.specs.map((s, i) => (
                        <tr
                          key={s.label}
                          className={i % 2 === 0 ? "bg-muted/40" : ""}
                        >
                          <th
                            scope="row"
                            className="px-4 py-3 font-semibold w-1/3 text-left"
                          >
                            {s.label}
                          </th>
                          <td
                            className={`px-4 py-3 text-muted-foreground ${
                              s.label.toLowerCase().includes("codice") ||
                              s.label.toLowerCase().includes("mpn")
                                ? "font-mono"
                                : ""
                            }`}
                          >
                            {s.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article>
                <div className="section-num mb-3">
                  <span>C1</span>
                  Compatibilità
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-balance">
                  Modelli compatibili
                </h2>
                <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {p.compat.map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-background border border-border text-sm"
                    >
                      <Check
                        className="h-4 w-4 text-success shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono">{m}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-4">
                  Non vedi il tuo modello?{" "}
                  <Link href="/contatti" className="link-underline text-primary">
                    Contattaci per verifica compatibilità
                  </Link>
                  .
                </p>
              </article>
            </div>

            {/* Sticky aside */}
            <aside className="lg:sticky lg:top-32 self-start space-y-5">
              <div className="rounded-xl bg-secondary text-secondary-foreground on-dark p-6 bracket-corners relative overflow-hidden">
                <div
                  className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="text-eyebrow text-primary-bright mb-2">
                    Supporto tecnico
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2 text-balance">
                    Hai dubbi sulla compatibilità?
                  </h3>
                  <p className="text-sm text-on-dark mb-4 text-pretty">
                    Mandaci la matricola del mezzo: confermiamo il codice giusto entro
                    2 ore.
                  </p>
                  <Link
                    href="/contatti"
                    className="block text-center py-3 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
                  >
                    Verifica gratuita
                  </Link>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold">Acquisto sicuro</span>
                </div>
                <p className="text-xs text-muted-foreground text-pretty">
                  Pagamenti criptati, fatturazione PA elettronica, P.IVA accettata.
                </p>
              </div>
            </aside>
          </div>
        </Section>

        {/* Related products */}
        <Section padding="lg" tone="default" className="border-t border-border">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="section-num mb-3">
                <span>R1</span>
                Potrebbero interessarti
              </div>
              <h2 className="text-display-md font-display font-bold text-balance">
                Ricambi compatibili e correlati
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
            </div>
            <Link
              href="/shop"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-foreground self-start md:self-end"
            >
              Vedi tutti i ricambi
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RELATED.map((rp, i) => (
              <li key={rp.sku}>
                <ProductCard product={rp} index={i} />
              </li>
            ))}
          </ul>
        </Section>
      </main>

      {/* Sticky mobile CTA */}
      <StickyMobileCta title={p.title} price={p.price} inStock={p.inStock} />

      <SiteFooter />
      <FloatingWhatsapp />

      {/* Structured data */}
      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Shop", url: "/shop" },
            { name: p.category, url: `/categoria/${p.categorySlug}` },
            { name: p.title, url: `/prodotto/${slug}` },
          ]),
          productLd({
            sku: p.sku,
            name: p.title,
            description: p.description,
            image: p.images.map((i) => `${SITE_URL}${i}`).join(",").split(",")[0],
            brand: p.brand,
            price: p.price,
            availability: stockKey,
            ratingValue: p.rating,
            reviewCount: p.reviewCount,
            url: `/prodotto/${slug}`,
          }),
        ]}
      />
    </>
  )
}
