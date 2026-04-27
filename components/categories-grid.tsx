import Link from "next/link"
import {
  Battery,
  Cable,
  Cog,
  Box,
  Filter,
  Gamepad2,
  Wrench,
  Droplets,
  Settings,
  CircleDot,
  ShieldCheck,
  GitBranch,
  ArrowRight,
} from "lucide-react"
import { Section } from "@/components/layout/section"

const categorie = [
  { n: "01", label: "Batterie e caricabatterie", href: "/categoria/batterie-caricabatterie/", icon: Battery, count: 1240 },
  { n: "02", label: "Componenti elettrici", href: "/categoria/componenti-elettrici/", icon: Cable, count: 2103 },
  { n: "03", label: "Componenti meccaniche", href: "/categoria/componenti-meccaniche/", icon: Cog, count: 1820 },
  { n: "04", label: "Componenti strutturali", href: "/categoria/componenti-strutturali/", icon: Box, count: 980 },
  { n: "05", label: "Filtri", href: "/categoria/filtri/", icon: Filter, count: 643 },
  { n: "06", label: "Joystick e scatole controllo", href: "/categoria/joystick-scatole-di-controllo/", icon: Gamepad2, count: 412 },
  { n: "07", label: "Parti del motore", href: "/categoria/parti-del-motore/", icon: Wrench, count: 1567 },
  { n: "08", label: "Parti idrauliche", href: "/categoria/parti-idrauliche/", icon: Droplets, count: 2244 },
  { n: "09", label: "Parti meccaniche", href: "/categoria/parti-meccaniche/", icon: Settings, count: 1922 },
  { n: "10", label: "Ruote e pneumatici", href: "/categoria/ruote-pneumatici/", icon: CircleDot, count: 380 },
  { n: "11", label: "Sicurezza e manutenzione", href: "/categoria/sicurezza-manutenzione/", icon: ShieldCheck, count: 567 },
  { n: "12", label: "Trasmissioni", href: "/categoria/trasmissioni/", icon: GitBranch, count: 489 },
]

export function CategoriesGrid() {
  return (
    <Section
      id="categorie"
      aria-labelledby="categorie-title"
      tone="default"
      padding="lg"
      className="overflow-hidden"
    >
      <div
        className="absolute inset-0 blueprint-dots-light opacity-[0.4] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-num mb-4">
              <span>02</span>
              Catalogo per categoria
            </div>
            <h2
              id="categorie-title"
              className="text-display-lg font-display font-bold text-balance"
            >
              Tutto quello che ti serve, organizzato per categoria
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty leading-relaxed max-w-xl">
              Naviga rapidamente tra le 12 macro-categorie. Ogni ricambio è verificato
              dai nostri tecnici prima di entrare a magazzino.
            </p>
          </div>
          <Link
            href="/shop"
            className="link-underline group inline-flex items-center gap-2 text-sm font-semibold text-foreground self-start md:self-auto whitespace-nowrap"
          >
            Vedi tutto il catalogo
            <ArrowRight className="h-4 w-4 hover-shift shift" aria-hidden="true" />
          </Link>
        </div>

        <ul role="list" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {categorie.map(({ n, label, href, icon: Icon, count }, i) => (
            <li key={href} className="reveal" data-delay={`${(i % 4) * 70}`}>
              <Link
                href={href}
                className="card-hover corner-notch group relative h-full flex flex-col p-5 bg-card border border-border hover:border-primary hover:shadow-md transition-all"
                aria-label={`${label} — ${count.toLocaleString("it-IT")} prodotti`}
              >
                <span
                  className="absolute top-3 right-4 text-mono-tag text-muted-foreground/70"
                  aria-hidden="true"
                >
                  {n}
                </span>

                <div className="flex items-start justify-between mb-5">
                  <div
                    className="h-12 w-12 rounded-md bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <h3 className="font-display font-bold text-foreground text-[15px] leading-tight">
                  {label}
                </h3>

                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-mono-tag text-muted-foreground">
                    {count.toLocaleString("it-IT")} ricambi
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
