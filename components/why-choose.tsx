import Image from "next/image"
import Link from "next/link"
import {
  Package,
  Award,
  Truck,
  Headphones,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { Section } from "@/components/layout/section"

const features = [
  {
    icon: Package,
    title: "15.000+ ricambi a magazzino",
    desc: "Compatibili con i principali marchi di mezzi da sollevamento. Disponibilità reale, non un catalogo virtuale.",
    proof: "Spedizione media in giornata",
  },
  {
    icon: Award,
    title: "Originali o alternativi testati",
    desc: "Selezioniamo solo ricambi originali OEM o alternativi tracciabili. Garanzia completa su ogni codice spedito.",
    proof: "Garanzia 12 mesi inclusa",
  },
  {
    icon: Headphones,
    title: "Supporto tecnico reale",
    desc: "Niente call center: parli direttamente con chi conosce le piattaforme aeree. Risposta media in 12 minuti.",
    proof: "Lun-Ven 8:30-18:00",
  },
  {
    icon: Truck,
    title: "Consegne 24/48h in Italia",
    desc: "Imballaggio professionale, tracciamento sempre disponibile. Anche urgenze nello stesso giorno per ordini entro le 12.",
    proof: "98,4% on-time delivery",
  },
]

export function WhyChoose() {
  return (
    <Section
      aria-labelledby="why-title"
      tone="default"
      padding="lg"
    >
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left: image + about */}
        <div className="reveal-left lg:col-span-5 lg:sticky lg:top-32">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-border bracket-corners">
            <Image
              src="/warehouse-parts.jpg"
              alt="Magazzino Ecatura con scaffalature di ricambi per piattaforme aeree"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary-foreground">
              <div className="text-eyebrow text-primary-bright mb-2 flex items-center gap-2">
                <span
                  className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]"
                  aria-hidden="true"
                />
                Il nostro magazzino
              </div>
              <p className="font-display text-xl font-bold leading-tight text-pretty">
                Migliaia di ricambi, sempre pronti alla spedizione dalla nostra sede di
                Thiene (VI).
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="section-num mb-4">
              <span>04</span>
              Perché Ecatura
            </div>
            <h2
              id="why-title"
              className="text-display-md font-display font-bold text-balance"
            >
              Esperienza, innovazione, dedizione
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">
              Da oltre 17 anni supportiamo professionisti, officine e aziende di
              noleggio con ricambi di qualità, consulenza tecnica reale e prezzi
              competitivi. Niente call center, niente attese: parli direttamente con
              chi conosce le piattaforme aeree.
            </p>
            <Link
              href="/chi-siamo"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 text-sm transition-colors"
            >
              Scopri di più su di noi
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: features grid (4 cards, more dense per card) */}
        <ul
          role="list"
          className="lg:col-span-7 grid sm:grid-cols-2 gap-4"
        >
          {features.map(({ icon: Icon, title, desc, proof }, i) => (
            <li
              key={title}
              className="reveal card-hover group p-6 rounded-lg border border-border bg-card hover:border-primary hover:shadow-md transition-all flex flex-col"
              data-delay={`${(i % 2) * 90}`}
            >
              <div
                className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors"
                aria-hidden="true"
              >
                <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display font-bold text-lg leading-tight text-balance">
                {title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed text-pretty flex-1">
                {desc}
              </p>
              <div className="mt-5 pt-4 border-t border-border flex items-center gap-2 text-xs font-semibold text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{proof}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
