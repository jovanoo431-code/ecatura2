import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  Award,
  Users,
  Target,
  Heart,
  ShieldCheck,
  Globe,
  ArrowRight,
  Quote,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"
import { Testimonials } from "@/components/testimonials"

export const metadata: Metadata = {
  title: "Chi siamo | 17 anni di esperienza ricambi piattaforme aeree | Ecatura",
  description:
    "Da oltre 17 anni Ecatura è il partner di fiducia di officine, aziende di noleggio e tecnici. Specialisti certificati in ricambi per piattaforme aeree e mezzi di sollevamento.",
  alternates: { canonical: "/chi-siamo" },
}

const valori = [
  {
    Icon: Target,
    title: "Specializzazione totale",
    desc: "Lavoriamo solo con piattaforme aeree e mezzi di sollevamento. Niente categorie generaliste, solo competenza verticale.",
  },
  {
    Icon: ShieldCheck,
    title: "Qualità garantita",
    desc: "Ogni ricambio è testato. Originali certificati o alternativi premium con compatibilità verificata.",
  },
  {
    Icon: Heart,
    title: "Cliente al centro",
    desc: "Un team tecnico che parla la tua lingua. Identifichiamo il codice giusto anche da una foto o dal numero del mezzo.",
  },
  {
    Icon: Globe,
    title: "Network internazionale",
    desc: "Rapporti diretti con i produttori europei e ricambisti specializzati. Velocità e prezzi competitivi.",
  },
]

const milestones = [
  { year: "2008", text: "Nasce Group C.S. Noleggi a Thiene (VI), focus sul noleggio di piattaforme aeree." },
  { year: "2014", text: "Espansione del magazzino ricambi: oltre 5.000 codici sempre disponibili." },
  { year: "2019", text: "Apertura del canale online dedicato alle officine: nasce il progetto Ecatura." },
  { year: "2023", text: "Lancio dell'e-commerce ufficiale ecatura.it con catalogo da 15.000+ ricambi." },
  { year: "2025", text: "1.500+ clienti attivi in Italia, ESM e Europa. Hub logistico potenziato." },
]

export default function ChiSiamoPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="La nostra storia"
          title="17 anni al fianco di chi lavora in quota"
          description="Siamo nati come azienda di noleggio piattaforme aeree. Oggi siamo i ricambisti specializzati a cui officine e flotte si rivolgono quando serve un pezzo certo, veloce e al prezzo giusto."
          breadcrumbs={[{ label: "Chi siamo" }]}
        />

        {/* Intro section */}
        <section className="mx-auto max-w-7xl px-6 py-16 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="text-xs uppercase tracking-wider font-bold text-primary mb-4">
              La nostra missione
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight text-balance mb-6">
              Far ripartire i mezzi prima possibile, senza compromessi su qualità e
              prezzo.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Ecatura nasce da un&apos;esigenza concreta: nel mondo del noleggio e della
                manutenzione di piattaforme aeree, ogni ora di fermo macchina costa.
                Aspettare il ricambio sbagliato è una sconfitta.
              </p>
              <p>
                Per questo abbiamo costruito un magazzino specializzato, un team tecnico
                competente e un canale logistico capace di consegnare in 24/48h in tutta
                Italia. Non vendiamo ricambi qualunque a chiunque: vendiamo soluzioni
                ai professionisti del settore.
              </p>
              <p className="font-semibold text-foreground">
                Oggi siamo orgogliosi di servire oltre 1.500 clienti tra officine
                autorizzate, aziende di noleggio e flotte di costruzioni.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contatti"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Contattaci
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border-2 border-foreground/20 font-semibold hover:bg-foreground/5 transition-colors"
              >
                Esplora il catalogo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-primary/20">
              <Image
                src="/warehouse-parts.jpg"
                alt="Magazzino Ecatura a Thiene con oltre 15.000 ricambi per piattaforme aeree"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-md shadow-2xl p-5 max-w-[220px]">
              <Award className="h-7 w-7 mb-2" />
              <div className="text-2xl font-bold font-display">17 anni</div>
              <div className="text-xs font-semibold mt-1">
                di esperienza nel settore mezzi di sollevamento
              </div>
            </div>
          </div>
        </section>

        {/* KPI */}
        <section className="bg-secondary text-secondary-foreground py-14 border-y border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 blueprint-dots opacity-50 pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { n: "1.500+", l: "Clienti attivi" },
              { n: "15.000+", l: "Ricambi a magazzino" },
              { n: "98,4%", l: "Spedizioni in 48h" },
              { n: "12+", l: "Brand certificati" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary-bright tabular-nums">
                  {s.n}
                </div>
                <div className="text-sm text-on-dark-muted mt-2 tracking-wide">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Valori */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="section-num justify-center mb-3">
              I nostri valori
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-balance">
              Quattro principi che guidano ogni nostra giornata
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {valori.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="p-7 rounded-lg bg-card border border-border hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-muted/40 py-16 border-y border-border">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center mb-12">
              <div className="section-num justify-center mb-3">
                La nostra timeline
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Da officina di noleggio a leader nei ricambi
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
            </div>
            <ol className="relative border-l-2 border-border ml-3 space-y-8">
              {milestones.map((m) => (
                <li key={m.year} className="pl-8 relative">
                  <span className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-primary border-4 border-background" />
                  <div className="font-display text-2xl font-bold text-primary mb-1">
                    {m.year}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Team teaser */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-2xl bg-secondary text-secondary-foreground p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center bracket-corners relative overflow-hidden">
            <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
            <div className="relative">
              <Quote className="h-10 w-10 text-primary-bright mb-5" />
              <p className="font-display text-2xl md:text-3xl font-bold leading-snug text-balance">
                &ldquo;Non vendiamo solo ricambi: aiutiamo i nostri clienti a tornare in
                quota nel più breve tempo possibile. È questo che ci rende diversi.&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary-bright/20 border-2 border-primary-bright flex items-center justify-center font-bold text-primary-bright">
                  CS
                </div>
                <div>
                  <div className="font-semibold">Carlo Speranza</div>
                  <div className="text-sm text-on-dark-muted">
                    Fondatore — Ecatura
                  </div>
                </div>
              </div>
            </div>
            <ul className="relative grid grid-cols-2 gap-4">
              {[
                { Icon: Users, n: "12", l: "Tecnici dedicati" },
                { Icon: ShieldCheck, n: "100%", l: "Reso gratuito 14gg" },
                { Icon: Award, n: "ISO", l: "Procedure certificate" },
                { Icon: Globe, n: "EU", l: "Consegne internazionali" },
              ].map(({ Icon, n, l }) => (
                <li
                  key={l}
                  className="rounded-md bg-white/5 border border-white/10 p-4 hover:border-primary-bright/40 transition-colors"
                >
                  <Icon className="h-5 w-5 text-primary-bright mb-2" />
                  <div className="font-display text-2xl font-bold">{n}</div>
                  <div className="text-xs text-on-dark-muted mt-0.5">{l}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Testimonials />
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
