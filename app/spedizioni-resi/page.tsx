import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import {
  Truck,
  PackageCheck,
  Clock,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Spedizioni e resi — Tempi, costi, garanzia",
  description:
    "Spedizione in 24/48h in tutta Italia, reso entro 14 giorni, garanzia 12 mesi sui ricambi originali. Scopri tempi, costi e procedure di reso Ecatura.",
  alternates: { canonical: "/spedizioni-resi" },
}

const cards = [
  {
    icon: Clock,
    title: "Spedizione 24/48h",
    desc: "Ordini entro le 12:00 partono in giornata. Consegna 1-3 giorni in Italia.",
  },
  {
    icon: PackageCheck,
    title: "Imballaggio professionale",
    desc: "Ogni ricambio viene imballato per resistere ad urti e umidità durante il trasporto.",
  },
  {
    icon: Truck,
    title: "Corrieri tracciati",
    desc: "Spediamo con i principali corrieri espressi: BRT, GLS, DHL, UPS, FedEx.",
  },
  {
    icon: ShieldCheck,
    title: "Assicurazione inclusa",
    desc: "Tutti gli ordini sono assicurati contro smarrimento e danneggiamento.",
  },
]

const tableShipping = [
  { dest: "Italia (zona 1)", time: "1-2 gg", cost: "Da € 9,90" },
  { dest: "Italia (isole / zone disagiate)", time: "2-4 gg", cost: "Da € 18,00" },
  { dest: "UE (Francia, Germania, Austria…)", time: "2-4 gg", cost: "Da € 24,00" },
  { dest: "UE (Spagna, Polonia, Romania…)", time: "3-6 gg", cost: "Da € 32,00" },
  { dest: "Spedizioni urgenti H24", time: "Stesso giorno", cost: "Su preventivo" },
]

export default function SpedizioniResiPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Spedizioni e resi"
          title="Veloci, tracciate, sicure"
          description="La tua piattaforma è ferma? Sappiamo cosa significa. Per questo abbiamo costruito un sistema logistico ottimizzato per il settore aeree."
          breadcrumbs={[{ label: "Spedizioni e resi" }]}
        />

        {/* Highlights */}
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cards.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="reveal card-hover bg-card border border-border rounded-lg p-6"
                  data-delay={`${i * 80}`}
                >
                  <div className="h-12 w-12 rounded-md bg-primary/15 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg leading-tight">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tabella tempi e costi */}
        <section className="bg-muted/40 py-20">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal-left">
              <span className="eyebrow mb-3">Tempi e costi</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Trasparenza totale sulle spedizioni
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Calcoliamo i costi in base a peso, volume e destinazione. Per ordini
                superiori a € 350 in Italia, la spedizione standard è gratuita.
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {[
                  "Tracciamento sempre disponibile",
                  "Possibilità di consegna su appuntamento",
                  "Servizio H24 per emergenze",
                  "Ritiro gratuito presso sede di Thiene (VI)",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 reveal-right">
              <div className="rounded-lg overflow-hidden border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-secondary text-secondary-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Destinazione</th>
                      <th className="text-left p-4 font-semibold">Tempi</th>
                      <th className="text-right p-4 font-semibold">Costo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {tableShipping.map((r) => (
                      <tr key={r.dest} className="hover:bg-muted/50 transition-colors">
                        <td className="p-4 font-medium text-foreground">{r.dest}</td>
                        <td className="p-4 text-muted-foreground">{r.time}</td>
                        <td className="p-4 text-right font-semibold text-foreground">
                          {r.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                * I prezzi sono indicativi e calcolati su un peso volumetrico medio.
                Il costo definitivo è sempre visualizzato in fase di checkout prima
                della conferma d'ordine.
              </p>
            </div>
          </div>
        </section>

        {/* Resi */}
        <section className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 reveal-left lg:sticky lg:top-32">
              <span className="eyebrow mb-3">Diritto di recesso</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Reso facile entro 14 giorni
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Hai 14 giorni di tempo dalla ricezione del prodotto per esercitare il
                diritto di recesso, secondo il Codice del Consumo italiano.
              </p>
              <Link
                href="/contatti"
                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 text-sm"
              >
                Richiedi assistenza reso
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 reveal-right space-y-5">
              {[
                {
                  icon: RotateCcw,
                  step: "01",
                  title: "Contattaci",
                  desc: "Inviaci una mail a info@ecatura.it con numero ordine e motivo del reso. Riceverai un modulo RMA con istruzioni.",
                },
                {
                  icon: PackageCheck,
                  step: "02",
                  title: "Imballa il prodotto",
                  desc: "Reimballa il ricambio nella confezione originale, integro e non installato. Allega il modulo RMA all'interno.",
                },
                {
                  icon: Truck,
                  step: "03",
                  title: "Spedisci a tue spese",
                  desc: "Spedisci con corriere tracciato all'indirizzo indicato. Le spese di spedizione di reso sono a carico del cliente, salvo prodotti difettosi.",
                },
                {
                  icon: ShieldCheck,
                  step: "04",
                  title: "Ricevi il rimborso",
                  desc: "Verifichiamo il prodotto entro 5 giorni lavorativi dal ricevimento e procediamo al rimborso totale sullo stesso metodo di pagamento usato.",
                },
              ].map(({ icon: Icon, step, title, desc }) => (
                <div
                  key={step}
                  className="flex items-start gap-5 p-6 rounded-lg border border-border bg-card hover:border-primary transition-colors"
                >
                  <div className="shrink-0 h-12 w-12 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-primary font-bold mb-1">
                      STEP {step}
                    </div>
                    <h3 className="font-display font-bold text-lg leading-tight">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3 p-5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm leading-relaxed">
                  <strong>Eccezioni al diritto di recesso:</strong> non sono
                  rimborsabili i prodotti realizzati su misura, modificati o
                  installati. In questi casi è ammesso reso solo in caso di difetto.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
