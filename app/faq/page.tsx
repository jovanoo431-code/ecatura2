import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { ArrowRight, Phone, Mail } from "lucide-react"
import { FaqAccordion } from "./faq-accordion"

export const metadata: Metadata = {
  title: "Domande frequenti — Ricambi piattaforme aeree",
  description:
    "Risposte alle domande più frequenti su ricambi per piattaforme aeree Genie, JLG, Haulotte, Manitou e Skyjack. Spedizioni, resi, compatibilità, garanzia.",
  alternates: { canonical: "/faq" },
}

const groups = [
  {
    title: "Ordini & spedizioni",
    items: [
      {
        q: "Quanto tempo ci vuole per ricevere il ricambio?",
        a: "Spediamo in 24/48 ore lavorative tutti i ricambi disponibili a magazzino. Per ordini ricevuti entro le 12:00 dei giorni feriali, la spedizione parte in giornata. La consegna in Italia avviene tipicamente in 1-3 giorni lavorativi tramite corriere espresso.",
      },
      {
        q: "Spedite anche all'estero?",
        a: "Sì. Spediamo in tutta Europa con corriere espresso e tracciamento. I tempi variano da 2 a 6 giorni lavorativi a seconda della destinazione. Per richieste fuori UE contattaci per un preventivo dedicato.",
      },
      {
        q: "Posso ritirare l'ordine direttamente da voi?",
        a: "Certamente. Il ritiro presso la nostra sede di Thiene (VI), in Via dei Salgari 1, è disponibile dal lunedì al venerdì, 8:30-12:30 / 14:00-18:00 previa conferma dell'ordine.",
      },
      {
        q: "Come posso tracciare la mia spedizione?",
        a: "Riceverai una mail automatica con il numero di tracking del corriere appena l'ordine viene affidato. Puoi sempre verificare lo stato anche dalla tua area personale.",
      },
    ],
  },
  {
    title: "Compatibilità & ricerca ricambio",
    items: [
      {
        q: "Come faccio a essere certo che il ricambio sia compatibile con la mia piattaforma?",
        a: "Ogni prodotto sul nostro sito riporta la lista di marche e modelli compatibili. Puoi cercare direttamente per codice produttore (es. 28160GT, 1001129093, B91234) oppure inviarci foto della targhetta del mezzo: i nostri tecnici verificano gratuitamente la compatibilità prima della spedizione.",
      },
      {
        q: "Non trovo il ricambio che mi serve, cosa posso fare?",
        a: "Inviaci una richiesta tramite la pagina Preventivo, allegando foto del pezzo o il numero di matricola del mezzo. Abbiamo accesso a oltre 50.000 referenze tramite la nostra rete di fornitori e nel 90% dei casi recuperiamo anche pezzi fuori produzione.",
      },
      {
        q: "Vendete solo ricambi originali o anche compatibili?",
        a: "Forniamo entrambe le opzioni. Per ogni ricambio specifichiamo se si tratta di originale OEM o di un'alternativa equivalente testata. Le alternative provengono da fornitori certificati e mantengono le stesse specifiche tecniche dell'originale.",
      },
    ],
  },
  {
    title: "Pagamenti & fatturazione",
    items: [
      {
        q: "Quali metodi di pagamento accettate?",
        a: "Accettiamo bonifico bancario, carte di credito (Visa, Mastercard, Amex), PayPal e contrassegno. Per i clienti business confermati offriamo pagamento a 30/60/90 giorni con riba bancaria.",
      },
      {
        q: "Rilasciate fattura?",
        a: "Sì, emettiamo fattura elettronica per tutti gli ordini, sia per privati che per aziende. La fattura ti arriva via SDI e in copia di cortesia via e-mail.",
      },
      {
        q: "Avete listini scontati per rivenditori e officine?",
        a: "Sì. Disponiamo di listini B2B dedicati a officine, aziende di noleggio e rivenditori. Contattaci con i tuoi dati aziendali per attivare un account riservato.",
      },
    ],
  },
  {
    title: "Garanzia & resi",
    items: [
      {
        q: "Che garanzia avete sui ricambi?",
        a: "Tutti i ricambi sono coperti da garanzia minima di 12 mesi (24 mesi sui prodotti originali OEM dove previsto dal produttore). La garanzia copre difetti di produzione e malfunzionamenti non imputabili a uso improprio o installazione errata.",
      },
      {
        q: "Posso restituire un ricambio se ho sbagliato l'acquisto?",
        a: "Sì. Hai 14 giorni dalla ricezione per restituire il prodotto, purché integro e non installato. Le spese di reso sono a carico del cliente. Per i prodotti speciali su ordinazione il diritto di recesso può essere limitato (vedi pagina Spedizioni e Resi).",
      },
      {
        q: "Cosa fare in caso di prodotto difettoso?",
        a: "Contattaci entro 8 giorni dalla ricezione: organizziamo il ritiro a nostre spese e ti inviamo immediatamente un sostitutivo o procediamo al rimborso totale, a tua scelta.",
      },
    ],
  },
  {
    title: "Supporto tecnico",
    items: [
      {
        q: "Posso chiamare per un consiglio tecnico?",
        a: "Assolutamente sì. Il nostro team tecnico è raggiungibile al +39 353 3296 926 dal lunedì al venerdì 8:30-18:00. Niente call center: parli direttamente con chi conosce le piattaforme aeree.",
      },
      {
        q: "Mi aiutate a installare il ricambio?",
        a: "Forniamo schede tecniche e documentazione PDF con ogni ordine. Per installazioni complesse possiamo metterti in contatto con officine convenzionate sul territorio.",
      },
    ],
  },
]

export default function FaqPage() {
  const flat = groups.flatMap((g) => g.items)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: flat.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Domande frequenti"
          title="Tutto quello che devi sapere prima di acquistare"
          description="Le risposte alle domande che riceviamo più spesso. Se non trovi quello che cerchi, contattaci: rispondiamo entro 2 ore lavorative."
          breadcrumbs={[{ label: "FAQ" }]}
        />

        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12">
            <aside className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <div className="reveal rounded-lg border border-border bg-card p-7">
                <span className="eyebrow mb-3">Hai fretta?</span>
                <h2 className="font-display text-2xl font-bold leading-tight">
                  Parla con un tecnico
                  <span className="brand-dot-lg" aria-hidden="true" />
                </h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Il telefono è il modo più rapido per identificare un ricambio o
                  verificare disponibilità immediata.
                </p>
                <a
                  href="tel:+393533296926"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +39 353 3296 926
                </a>
                <a
                  href="mailto:info@ecatura.it"
                  className="mt-3 flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@ecatura.it
                </a>
                <div className="mt-6 pt-6 border-t border-border">
                  <Link
                    href="/richiedi-preventivo"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground link-underline"
                  >
                    Richiedi preventivo gratuito
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-12">
              {groups.map((g, i) => (
                <div key={g.title} className="reveal" data-delay={`${i * 80}`}>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-5 flex items-center gap-3">
                    <span
                      className="inline-block h-2 w-2 bg-primary rounded-[2px]"
                      aria-hidden="true"
                    />
                    {g.title}
                  </h2>
                  <FaqAccordion items={g.items} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  )
}
