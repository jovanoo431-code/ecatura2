import type { Metadata } from "next"
import Link from "next/link"
import { Upload, CheckCircle2, FileText, Clock, Shield, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Richiedi preventivo gratuito | Ricambi piattaforme aeree | Ecatura",
  description:
    "Richiedi un preventivo gratuito e senza impegno per ricambi di piattaforme aeree. Carica foto del pezzo, ricevi prezzo e disponibilità entro 2 ore lavorative.",
  alternates: { canonical: "/richiedi-preventivo" },
}

const benefits = [
  { Icon: Clock, t: "Risposta in 2 ore", d: "Negli orari lavorativi" },
  { Icon: Shield, t: "100% gratuito", d: "Nessun impegno d'acquisto" },
  { Icon: FileText, t: "Codici certificati", d: "Solo ricambi originali o compatibili premium" },
  { Icon: CheckCircle2, t: "Supporto tecnico", d: "Identifichiamo il pezzo dalla foto" },
]

export default function PreventivoPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Preventivo gratuito"
          title="Mandaci codice o foto. Lo troviamo noi."
          description="Compila il form qui sotto: anche senza codice, dalla sola foto del pezzo o dal numero del mezzo identifichiamo il ricambio giusto e ti inviamo prezzo e disponibilità."
          breadcrumbs={[{ label: "Richiedi preventivo" }]}
        />

        <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-8">
            <div className="bg-card border border-border rounded-xl p-7 lg:p-10">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold">
                    Form preventivo
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Compila i campi: più dettagli ci dai, prima possiamo rispondere.
                  </p>
                </div>
              </div>

              <form className="space-y-6">
                {/* Step 1: Mezzo */}
                <FormStep n="1" title="Sul mezzo">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Marca *">
                      <select className="form-input" required>
                        <option value="">Seleziona...</option>
                        <option>Genie</option>
                        <option>JLG</option>
                        <option>Haulotte</option>
                        <option>Manitou</option>
                        <option>Skyjack</option>
                        <option>Snorkel</option>
                        <option>Niftylift</option>
                        <option>Altro</option>
                      </select>
                    </Field>
                    <Field label="Modello *">
                      <input
                        type="text"
                        required
                        placeholder="es. GS-1930, 600AJ, Compact 12..."
                        className="form-input"
                      />
                    </Field>
                    <Field label="Anno costruzione">
                      <input
                        type="text"
                        placeholder="es. 2018"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Numero matricola">
                      <input
                        type="text"
                        placeholder="Se disponibile"
                        className="form-input"
                      />
                    </Field>
                  </div>
                </FormStep>

                {/* Step 2: Ricambio */}
                <FormStep n="2" title="Sul ricambio">
                  <div className="space-y-4">
                    <Field label="Cosa cerchi? *">
                      <textarea
                        required
                        rows={4}
                        placeholder="Descrivi il ricambio: codice produttore, descrizione, posizione sul mezzo..."
                        className="form-input resize-none"
                      />
                    </Field>
                    <Field label="Quantità">
                      <input type="number" defaultValue={1} className="form-input md:max-w-[200px]" />
                    </Field>
                    <Field label="Carica foto del pezzo (consigliato)">
                      <label className="flex flex-col items-center justify-center gap-3 py-8 px-4 rounded-md border-2 border-dashed border-border bg-muted/40 hover:bg-muted/60 hover:border-primary cursor-pointer transition-colors">
                        <Upload className="h-7 w-7 text-primary" />
                        <div className="text-center">
                          <div className="font-semibold text-sm">
                            Trascina i file qui o clicca per caricare
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            JPG, PNG, PDF — max 10MB cad. (fino a 5 file)
                          </div>
                        </div>
                        <input type="file" multiple accept="image/*,.pdf" className="hidden" />
                      </label>
                    </Field>
                  </div>
                </FormStep>

                {/* Step 3: Contatti */}
                <FormStep n="3" title="I tuoi contatti">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Nome e cognome *">
                      <input type="text" required className="form-input" />
                    </Field>
                    <Field label="Azienda">
                      <input type="text" className="form-input" />
                    </Field>
                    <Field label="Email *">
                      <input type="email" required className="form-input" />
                    </Field>
                    <Field label="Telefono *">
                      <input type="tel" required className="form-input" />
                    </Field>
                    <Field label="P.IVA">
                      <input type="text" className="form-input" />
                    </Field>
                    <Field label="Urgenza">
                      <select className="form-input" defaultValue="standard">
                        <option value="urgent">Urgente — entro 24h</option>
                        <option value="standard">Standard — 2-3 giorni</option>
                        <option value="planned">Pianificata — questa settimana</option>
                      </select>
                    </Field>
                  </div>
                </FormStep>

                <div className="flex items-start gap-2">
                  <input type="checkbox" required id="privacy-pre" className="mt-1 accent-primary" />
                  <label htmlFor="privacy-pre" className="text-xs text-muted-foreground">
                    Acconsento al trattamento dei dati personali secondo la{" "}
                    <Link href="#" className="text-primary underline">Privacy Policy</Link>.
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors w-full sm:w-auto"
                  >
                    Invia richiesta preventivo
                  </button>
                  <span className="text-xs text-muted-foreground">
                    Risposta garantita entro 2 ore lavorative
                  </span>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-secondary text-secondary-foreground rounded-xl p-6 bracket-corners relative overflow-hidden">
              <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
              <div className="relative section-num mb-3">
                Perché Ecatura
              </div>
              <ul className="relative space-y-3.5">
                {benefits.map(({ Icon, t, d }) => (
                  <li key={t} className="flex gap-3">
                    <Icon className="h-5 w-5 text-primary-bright shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">{t}</div>
                      <div className="text-xs text-on-dark-muted mt-0.5">{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6">
              <Phone className="h-6 w-6 mb-3" />
              <h3 className="font-display text-lg font-bold mb-1">
                Hai urgenza?
              </h3>
              <p className="text-sm opacity-90 mb-4">
                Per richieste critiche chiama direttamente il nostro tecnico.
              </p>
              <a
                href="tel:+393533296926"
                className="block text-center py-3 rounded-md bg-primary-foreground text-primary font-bold hover:opacity-90 transition-opacity"
              >
                +39 353 3296 926
              </a>
            </div>

            <div className="rounded-xl border border-border p-6 bg-card">
              <h3 className="font-display text-lg font-bold mb-3">
                Come funziona
              </h3>
              <ol className="space-y-3 text-sm">
                {[
                  "Compili il form (anche solo con foto)",
                  "Il nostro tecnico identifica il codice",
                  "Ti inviamo prezzo e disponibilità",
                  "Confermi e spediamo in 24/48h",
                ].map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />

      <style>{`
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid var(--border);
          background: var(--background);
          color: var(--foreground);
          font-size: 0.875rem;
          outline: none;
          transition: all 0.15s;
        }
        .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px color-mix(in oklch, var(--primary) 20%, transparent);
        }
      `}</style>
    </>
  )
}

function FormStep({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
          {n}
        </span>
        <h3 className="font-display text-lg font-bold">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5">{label}</span>
      {children}
    </label>
  )
}
