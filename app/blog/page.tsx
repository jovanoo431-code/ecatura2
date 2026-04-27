import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Clock, Tag } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Blog & Guide tecniche | Manutenzione piattaforme aeree | Ecatura",
  description:
    "Guide pratiche, tutorial di manutenzione e consigli da tecnici esperti su piattaforme aeree, ricambi e sicurezza. Tutto quello che serve a chi lavora in quota.",
  alternates: { canonical: "/blog" },
}

const articles = [
  {
    slug: "come-scegliere-filtro-idraulico-genie",
    title: "Come scegliere il filtro idraulico giusto per piattaforme Genie",
    excerpt:
      "Una guida completa per identificare il filtro corretto, capire la differenza tra micron e portata, e quando sostituirlo per evitare guasti costosi.",
    img: "/product-filter.jpg",
    category: "Guide tecniche",
    readTime: "6 min",
    date: "12 Apr 2026",
    featured: true,
  },
  {
    slug: "manutenzione-batterie-piattaforme-elettriche",
    title: "Manutenzione delle batterie nelle piattaforme aeree elettriche",
    excerpt:
      "Errori comuni, ciclo di vita reale, segnali da non sottovalutare e calendario di manutenzione consigliato.",
    img: "/product-strobe.jpg",
    category: "Manutenzione",
    readTime: "8 min",
    date: "8 Apr 2026",
  },
  {
    slug: "joystick-jlg-non-risponde-cosa-controllare",
    title: "Il joystick JLG non risponde: cosa controllare prima di sostituirlo",
    excerpt:
      "Checklist diagnostica in 7 passaggi: nel 60% dei casi non serve sostituire l'intera scatola di controllo.",
    img: "/product-joystick.jpg",
    category: "Troubleshooting",
    readTime: "5 min",
    date: "1 Apr 2026",
  },
  {
    slug: "differenze-genie-jlg-haulotte",
    title: "Genie vs JLG vs Haulotte: differenze tecniche e ricambi compatibili",
    excerpt:
      "Confronto pratico tra i tre brand più diffusi: punti di forza, criticità ricorrenti e disponibilità ricambi.",
    img: "/platform-articulated.jpg",
    category: "Confronti",
    readTime: "10 min",
    date: "25 Mar 2026",
  },
  {
    slug: "verifica-periodica-piattaforme-2026",
    title: "Verifica periodica piattaforme 2026: cosa cambia",
    excerpt:
      "Aggiornamenti normativi 2026 sulla verifica obbligatoria, scadenze, documentazione e ricambi sostitutivi richiesti.",
    img: "/platform-telescopic.jpg",
    category: "Normativa",
    readTime: "7 min",
    date: "15 Mar 2026",
  },
  {
    slug: "pneumatici-piene-vs-aria-piattaforme",
    title: "Pneumatici pieni vs ad aria: quale scegliere",
    excerpt:
      "Vantaggi, svantaggi e contesti d'uso per fare la scelta giusta in base al tipo di cantiere.",
    img: "/platform-vertical.jpg",
    category: "Guide tecniche",
    readTime: "4 min",
    date: "5 Mar 2026",
  },
]

const categories = [
  "Tutti",
  "Guide tecniche",
  "Manutenzione",
  "Troubleshooting",
  "Confronti",
  "Normativa",
]

export default function BlogPage() {
  const featured = articles.find((a) => a.featured)
  const others = articles.filter((a) => !a.featured)

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Blog & Guide tecniche"
          title="Conoscenza che fa la differenza in quota"
          description="Tutorial, guide pratiche e analisi tecniche scritte da chi le piattaforme aeree le smonta ogni giorno. Risparmia tempo, evita errori, lavora sicuro."
          breadcrumbs={[{ label: "Blog" }]}
        />

        {/* Categories filter */}
        <div className="border-b border-border bg-background sticky top-[62px] z-30">
          <div className="mx-auto max-w-7xl px-6 py-3 flex gap-2 overflow-x-auto">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/70 text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Featured */}
        {featured && (
          <section className="mx-auto max-w-7xl px-6 pt-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all bg-card"
            >
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-[4/3] lg:aspect-auto bg-muted">
                  <Image
                    src={featured.img}
                    alt={featured.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
                    In evidenza
                  </span>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-primary" />
                      {featured.category}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.readTime}
                    </span>
                    <span>·</span>
                    <span>{featured.date}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-balance mb-4 group-hover:text-primary transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-semibold">
                    Leggi l&apos;articolo
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Grid */}
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group block rounded-xl overflow-hidden border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                  <Image
                    src={a.img}
                    alt={a.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="font-semibold text-primary">{a.category}</span>
                    <span>·</span>
                    <span>{a.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug mb-3 group-hover:text-primary transition-colors text-balance">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {a.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{a.date}</span>
                    <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-secondary text-secondary-foreground py-16 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1.5 w-32 bg-primary-bright" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <div className="section-num justify-center mb-4">Newsletter Ecatura</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-balance mb-4">
              Ricevi le nostre guide direttamente in casella email
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="text-on-dark mb-7">
              Una newsletter al mese con i tutorial più richiesti, novità tecniche e
              promozioni dedicate ai professionisti.
            </p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="La tua email"
                className="flex-1 px-4 py-3 rounded-md bg-background text-foreground border-2 border-transparent focus:border-primary-bright outline-none"
              />
              <button className="px-6 py-3 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors">
                Iscrivimi
              </button>
            </form>
            <p className="text-xs text-on-dark-muted mt-3">
              Niente spam, solo contenuti utili. Disiscrizione con un click.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
