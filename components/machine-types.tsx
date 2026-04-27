import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section } from "@/components/layout/section"

const tipi = [
  {
    n: "01",
    label: "Piattaforme a pantografo",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-pantografo",
    image: "/platform-scissor.jpg",
    desc: "Sollevamento verticale per interni e cantieri",
  },
  {
    n: "02",
    label: "Piattaforme a braccio articolato",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-braccio-articolato",
    image: "/platform-articulated.jpg",
    desc: "Versatilità per spazi complessi e angoli",
  },
  {
    n: "03",
    label: "Piattaforme a colonna",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-colonna",
    image: "/platform-vertical.jpg",
    desc: "Compatte e leggere per ambienti ridotti",
  },
  {
    n: "04",
    label: "Piattaforme a braccio telescopico",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-braccio-telescopico",
    image: "/platform-telescopic.jpg",
    desc: "Massima portata e raggio di azione",
  },
]

export function MachineTypes() {
  return (
    <Section
      aria-labelledby="machine-types-title"
      tone="muted"
      padding="lg"
      className="overflow-hidden"
    >
      <div
        className="absolute inset-0 diag-stripes pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="section-num justify-center mb-4">
            <span>03</span>
            Cerca per modello
          </div>
          <h2
            id="machine-types-title"
            className="text-display-lg font-display font-bold text-balance"
          >
            Hai una piattaforma specifica? Trova subito i ricambi compatibili
            <span className="brand-dot-lg" aria-hidden="true" />
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty leading-relaxed">
            Seleziona il tipo del tuo mezzo: ti mostreremo solo i ricambi compatibili,
            filtrati per marca e modello.
          </p>
        </div>

        <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tipi.map((t, i) => (
            <li key={t.href} className="reveal" data-delay={`${i * 100}`}>
              <Link
                href={t.href}
                className="card-hover group relative h-full flex flex-col bg-background rounded-lg overflow-hidden border border-border hover:border-primary hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                  <Image
                    src={t.image || "/placeholder.svg"}
                    alt={t.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider">
                    Compatibile
                  </div>
                  <div
                    className="absolute top-3 right-3 text-mono-tag text-white/80"
                    aria-hidden="true"
                  >
                    {t.n}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-lg text-foreground leading-tight">
                    {t.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-snug flex-1">
                    {t.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    Trova ricambi
                    <ArrowRight
                      className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
