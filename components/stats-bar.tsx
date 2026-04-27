import { Section } from "@/components/layout/section"

const stats = [
  { value: "15.000+", label: "Ricambi a catalogo" },
  { value: "24/48h", label: "Tempi di consegna" },
  { value: "1.500+", label: "Aziende clienti" },
  { value: "17 anni", label: "Esperienza nel settore" },
]

export function StatsBar() {
  return (
    <Section
      aria-label="Numeri Ecatura"
      tone="dark"
      padding="sm"
      containerClassName="relative"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 industrial-tag text-primary-bright bg-secondary px-3"
        aria-hidden="true"
      >
        By the numbers
      </div>
      <ul
        role="list"
        className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10"
      >
        {stats.map((s, i) => (
          <li
            key={s.label}
            className={`reveal px-6 py-4 text-center ${i === 0 ? "border-l-0 pl-0" : ""}`}
            data-delay={`${i * 90}`}
          >
            <div className="font-display text-3xl md:text-4xl font-bold text-primary-bright leading-none tabular-nums">
              {s.value}
            </div>
            <div className="mt-2 text-sm text-on-dark-muted tracking-wide">
              {s.label}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
