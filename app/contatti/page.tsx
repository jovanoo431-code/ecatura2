import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Contatti | Assistenza tecnica ricambi piattaforme aeree | Ecatura",
  description:
    "Contatta il team tecnico Ecatura: telefono, WhatsApp, email o form. Risposta entro 2 ore lavorative. Sede a Thiene (VI), assistenza in tutta Italia.",
  alternates: { canonical: "/contatti" },
}

export default function ContattiPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Siamo qui per aiutarti"
          title="Parla con un tecnico vero, non con un bot"
          description="Cerchi un ricambio specifico? Hai bisogno di assistenza per identificare un codice? Il nostro team risponde entro 2 ore lavorative."
          breadcrumbs={[{ label: "Contatti" }]}
        />

        <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-12 gap-10">
          {/* Contact options */}
          <div className="lg:col-span-5 space-y-4">
            <ContactCard
              Icon={Phone}
              title="Chiama subito"
              value="+39 353 3296 926"
              href="tel:+393533296926"
              note="Lun-Ven 8:30-18:00 — Sab 9:00-12:30"
              primary
            />
            <ContactCard
              Icon={MessageCircle}
              title="WhatsApp Business"
              value="Inviaci foto del pezzo"
              href="https://wa.me/393533296926"
              note="Risposta in pochi minuti negli orari di ufficio"
            />
            <ContactCard
              Icon={Mail}
              title="Email commerciale"
              value="info@ecatura.it"
              href="mailto:info@ecatura.it"
              note="Risposta entro 2 ore lavorative"
            />
            <ContactCard
              Icon={MapPin}
              title="Vieni a trovarci"
              value="Via Santa Rosa 29, Thiene (VI)"
              href="https://maps.google.com/?q=Via+Santa+Rosa+29+Thiene+VI"
              note="Su appuntamento — Group C.S. Noleggi s.r.l."
            />
            <ContactCard
              Icon={Clock}
              title="Orari magazzino"
              value="Lun-Ven 8:30-12:30 / 14:00-18:00"
              note="Sabato chiuso al pubblico — Ritiri solo su prenotazione"
            />
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-card border border-border rounded-xl p-7 lg:p-10 shadow-sm">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Scrivici un messaggio
              </h2>
              <p className="text-muted-foreground mb-7">
                Più dettagli ci dai (codice, marca, modello mezzo), più velocemente
                troviamo il ricambio giusto.
              </p>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Nome e cognome" required>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Email" required>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Telefono">
                  <input
                    type="tel"
                    autoComplete="tel"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Azienda">
                  <input
                    type="text"
                    autoComplete="organization"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Marca del mezzo" className="md:col-span-1">
                  <select className="form-input">
                    <option>Seleziona...</option>
                    <option>Genie</option>
                    <option>JLG</option>
                    <option>Haulotte</option>
                    <option>Manitou</option>
                    <option>Skyjack</option>
                    <option>Snorkel</option>
                    <option>Niftylift</option>
                    <option>Altro</option>
                  </select>
                </FormField>
                <FormField label="Modello mezzo" className="md:col-span-1">
                  <input
                    type="text"
                    placeholder="es. GS-1930, 600AJ..."
                    className="form-input"
                  />
                </FormField>
                <FormField label="Messaggio" required className="md:col-span-2">
                  <textarea
                    required
                    rows={5}
                    placeholder="Descrivi il ricambio che cerchi, includi codici se disponibili..."
                    className="form-input resize-none"
                  />
                </FormField>
                <div className="md:col-span-2 flex items-start gap-2">
                  <input
                    type="checkbox"
                    required
                    id="privacy"
                    className="mt-1 accent-primary"
                  />
                  <label htmlFor="privacy" className="text-xs text-muted-foreground">
                    Ho letto la{" "}
                    <Link href="#" className="text-primary underline">
                      Privacy Policy
                    </Link>{" "}
                    e acconsento al trattamento dei dati ai fini della richiesta.
                  </label>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Invia richiesta
                  </button>
                  <p className="text-xs text-muted-foreground mt-3">
                    Risposta garantita entro 2 ore lavorative
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section className="border-t border-border">
          <div className="aspect-[16/6] bg-muted relative grid-bg">
            <iframe
              title="Mappa sede Ecatura — Via Santa Rosa 29 Thiene (VI)"
              src="https://www.google.com/maps?q=Via+Santa+Rosa+29+Thiene+VI&output=embed"
              loading="lazy"
              className="absolute inset-0 w-full h-full grayscale"
            />
          </div>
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

function ContactCard({
  Icon,
  title,
  value,
  href,
  note,
  primary,
}: {
  Icon: React.ElementType
  title: string
  value: string
  href?: string
  note?: string
  primary?: boolean
}) {
  const content = (
    <div
      className={`p-5 rounded-lg border transition-all ${
        primary
          ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
          : "bg-card border-border hover:border-primary/40 hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`h-11 w-11 rounded-md flex items-center justify-center shrink-0 ${
            primary ? "bg-primary-foreground/15" : "bg-primary/10"
          }`}
        >
          <Icon className={`h-5 w-5 ${primary ? "" : "text-primary"}`} />
        </div>
        <div className="flex-1">
          <div
            className={`text-xs uppercase tracking-wider font-bold mb-1 ${
              primary ? "opacity-70" : "text-primary"
            }`}
          >
            {title}
          </div>
          <div className="font-semibold">{value}</div>
          {note && (
            <div
              className={`text-xs mt-1 ${
                primary ? "opacity-80" : "text-muted-foreground"
              }`}
            >
              {note}
            </div>
          )}
        </div>
      </div>
    </div>
  )
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
      {content}
    </a>
  ) : (
    content
  )
}

function FormField({
  label,
  required,
  children,
  className,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="block text-sm font-semibold mb-1.5">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  )
}
