import Link from "next/link"
import { ArrowRight, Phone, FileText } from "lucide-react"
import { Section } from "@/components/layout/section"

export function CtaSection() {
  return (
    <Section
      aria-labelledby="cta-title"
      tone="default"
      padding="lg"
    >
      <div className="relative overflow-hidden rounded-2xl bg-secondary text-secondary-foreground on-dark p-10 md:p-16 lg:p-20 bracket-corners">
        <div
          className="absolute inset-0 blueprint-dots opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-bright/25 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 h-1.5 w-1/3 bg-primary-bright"
          aria-hidden="true"
        />

        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="section-num mb-5">
              <span>07</span>
              Non trovi il ricambio?
            </div>
            <h2
              id="cta-title"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.05] text-balance"
            >
              Mandaci codice o foto del pezzo:{" "}
              <span className="text-primary-bright">lo troviamo noi.</span>
            </h2>
            <p className="mt-5 text-on-dark text-lg max-w-xl text-pretty">
              Anche per ricambi obsoleti, particolari o di nicchia. Risposta entro
              2 ore in giorni lavorativi.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link
              href="/richiedi-preventivo"
              className="hover-shift group flex items-center justify-between gap-4 px-6 py-5 bg-primary-bright text-primary-foreground rounded-md font-bold hover:bg-white hover:text-primary transition-colors"
            >
              <span className="flex items-center gap-3">
                <FileText className="h-5 w-5" aria-hidden="true" />
                Richiedi un preventivo
              </span>
              <ArrowRight className="h-5 w-5 shift" aria-hidden="true" />
            </Link>
            <a
              href="tel:+393533296926"
              className="hover-shift group flex items-center justify-between gap-4 px-6 py-5 bg-white/5 border border-white/15 hover:bg-white/10 hover:border-primary-bright/60 text-secondary-foreground rounded-md font-bold transition-colors"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-bright" aria-hidden="true" />
                <span className="font-mono">+39 353 3296 926</span>
              </span>
              <ArrowRight className="h-5 w-5 shift" aria-hidden="true" />
            </a>
            <p className="text-mono-tag text-on-dark-muted text-center">
              Lun-Ven 8:30-18:00 · Risposta media 12 minuti
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
