import { Quote } from "lucide-react"
import { Section } from "@/components/layout/section"

const reviews = [
  {
    quote:
      "Ricambio Genie ricevuto in 36 ore. La piattaforma era ferma da 3 giorni, con Ecatura sono ripartito subito. Prezzi onesti e supporto reale al telefono.",
    name: "Marco Bertin",
    role: "Titolare, Bertin Noleggi",
    location: "Verona",
    rating: 5,
  },
  {
    quote:
      "Finalmente un fornitore che capisce il settore. Mi hanno aiutato a identificare un joystick obsoleto JLG che non riuscivo a trovare da nessuna parte.",
    name: "Andrea Conti",
    role: "Responsabile officina, Edilcantieri SpA",
    location: "Milano",
    rating: 5,
  },
  {
    quote:
      "Lavoriamo con loro da 4 anni come rivenditori. Listini chiari, disponibilità ottima e fatturazione precisa. Consigliati a chi cerca affidabilità.",
    name: "Giulia Rossi",
    role: "Acquisti, Tecnoplatform Srl",
    location: "Bologna",
    rating: 5,
  },
]

function Stars({ value }: { value: number }) {
  return (
    <div className="inline-flex items-center" role="img" aria-label={`Valutazione ${value} su 5`}>
      <span className="sr-only">{value} su 5 stelle</span>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={
              i < value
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

export function Testimonials() {
  return (
    <Section
      aria-labelledby="reviews-title"
      tone="muted"
      padding="lg"
      className="overflow-hidden"
    >
      <div
        className="absolute inset-0 blueprint-dots-light opacity-[0.5] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-num mb-4">
              <span>06</span>
              Recensioni verificate
            </div>
            <h2
              id="reviews-title"
              className="text-display-lg font-display font-bold text-balance"
            >
              1.500+ aziende ci scelgono ogni giorno
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto">
            <Stars value={5} />
            <div>
              <div className="font-display font-bold text-lg leading-none">4.9 / 5</div>
              <div className="text-xs text-muted-foreground mt-1">
                su oltre 850 recensioni
              </div>
            </div>
          </div>
        </div>

        <ul role="list" className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <li key={r.name} className="reveal" data-delay={`${(i % 3) * 110}`}>
              <figure className="card-hover bracket-corners relative h-full bg-card border border-border rounded-lg p-7 hover:border-primary transition-all flex flex-col">
                <Quote
                  className="absolute top-5 right-5 h-7 w-7 text-primary/30"
                  aria-hidden="true"
                />
                <Stars value={r.rating} />
                <blockquote className="mt-4 text-foreground leading-relaxed text-pretty flex-1">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-border">
                  <div className="font-display font-bold text-foreground leading-tight">
                    {r.name}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{r.role}</div>
                  <div className="text-mono-tag text-muted-foreground/80 mt-2">
                    {r.location.toUpperCase()} · IT
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
