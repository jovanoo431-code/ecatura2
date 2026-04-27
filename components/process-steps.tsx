import { Search, ClipboardCheck, PackageCheck, Wrench } from "lucide-react"
import { Section } from "@/components/layout/section"

const steps = [
  {
    n: "01",
    icon: Search,
    title: "Identifica il ricambio",
    desc: "Cerca per codice, modello del mezzo o categoria. I nostri tecnici sono a disposizione per aiutarti.",
  },
  {
    n: "02",
    icon: ClipboardCheck,
    title: "Verifichiamo la compatibilità",
    desc: "Ogni ordine viene controllato manualmente per garantire la corretta compatibilità con la tua macchina.",
  },
  {
    n: "03",
    icon: PackageCheck,
    title: "Spediamo in 24/48h",
    desc: "Imballaggio professionale e tracciamento sempre disponibile. Spedizione veloce in tutta Italia.",
  },
  {
    n: "04",
    icon: Wrench,
    title: "Installi e lavori",
    desc: "Documentazione tecnica inclusa. Hai dubbi sull'installazione? Il nostro supporto è sempre attivo.",
  },
]

export function ProcessSteps() {
  return (
    <Section
      aria-labelledby="process-title"
      tone="dark"
      padding="lg"
      className="overflow-hidden"
    >
      <div
        className="absolute inset-0 blueprint-dots opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-num justify-center mb-4">
            <span>05</span>
            Come funziona
          </div>
          <h2
            id="process-title"
            className="text-display-lg font-display font-bold text-balance"
          >
            Dal click al cantiere in 4 passaggi
            <span className="brand-dot-lg" aria-hidden="true" />
          </h2>
          <p className="mt-4 text-on-dark text-pretty leading-relaxed">
            Un processo trasparente, pensato per chi non ha tempo da perdere.
          </p>
        </div>

        <ol
          role="list"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
        >
          {steps.map(({ n, icon: Icon, title, desc }, i) => (
            <li key={n} className="reveal relative" data-delay={`${i * 130}`}>
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-12 left-full w-6 h-0 border-t-2 border-dashed border-primary-bright/40 pointer-events-none z-0"
                  aria-hidden="true"
                />
              )}
              <div className="relative bg-white/[0.04] backdrop-blur border border-white/10 rounded-lg p-6 hover:border-primary-bright/60 hover:bg-white/[0.06] transition-all h-full">
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="h-12 w-12 rounded-md bg-primary-bright text-primary-foreground flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className="font-display text-5xl font-black text-primary-bright/40 tabular-nums leading-none"
                    aria-hidden="true"
                  >
                    {n}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-secondary-foreground leading-tight">
                  <span className="sr-only">Passo {n}: </span>
                  {title}
                </h3>
                <p className="mt-2 text-sm text-on-dark-muted leading-relaxed text-pretty">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
