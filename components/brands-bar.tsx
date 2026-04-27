import { Section } from "@/components/layout/section"

const brands = [
  "Genie",
  "JLG",
  "Haulotte",
  "Manitou",
  "Skyjack",
  "Snorkel",
  "Niftylift",
  "Dingli",
  "Airo",
  "Magni",
  "Hinowa",
  "Palazzani",
]

export function BrandsBar() {
  return (
    <Section
      aria-label="Brand compatibili"
      tone="default"
      padding="sm"
      className="border-y border-border"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <p className="text-eyebrow text-muted-foreground inline-flex items-center gap-2">
          <span className="block h-1.5 w-1.5 bg-primary rounded-[1px]" aria-hidden="true" />
          Compatibili con i principali brand del settore
        </p>
        <span className="text-mono-tag text-muted-foreground">
          12+ brand · Originali e alternativi certificati
        </span>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10"
          aria-hidden="true"
        />

        <ul role="list" className="flex marquee gap-12 whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <li
              key={`${b}-${i}`}
              className="flex items-center justify-center shrink-0 px-6"
              aria-hidden={i >= brands.length ? "true" : undefined}
            >
              <span className="font-display text-2xl md:text-3xl font-bold text-foreground/30 hover:text-foreground transition-colors tracking-tight">
                {b}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
