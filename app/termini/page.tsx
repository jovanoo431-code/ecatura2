import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "Termini e condizioni di vendita",
  description:
    "Termini e condizioni generali di vendita di Ecatura — Group C.S. Noleggi s.r.l.",
  alternates: { canonical: "/termini" },
}

export default function TerminiPage() {
  return (
    <LegalLayout
      eyebrow="Termini di vendita"
      title="Termini e condizioni"
      description="Le condizioni generali di vendita applicate a tutti gli ordini effettuati su ecatura.it."
      breadcrumbLabel="Termini"
      updatedAt="01 marzo 2026"
      sections={[
        {
          title: "1. Oggetto",
          body: (
            <p>
              Le presenti condizioni generali disciplinano la vendita di prodotti
              tramite il sito ecatura.it gestito da Group C.S. Noleggi s.r.l. (di
              seguito "Venditore"). L'effettuazione dell'ordine implica l'accettazione
              integrale dei presenti termini.
            </p>
          ),
        },
        {
          title: "2. Prodotti e prezzi",
          body: (
            <p>
              Tutti i prezzi indicati sul sito sono espressi in Euro e si intendono
              IVA esclusa, salvo diversa indicazione. Il Venditore si riserva il
              diritto di modificare i prezzi in qualsiasi momento, fermo restando che
              il prezzo applicato sarà quello indicato al momento della conferma
              dell'ordine.
            </p>
          ),
        },
        {
          title: "3. Ordine e conclusione del contratto",
          body: (
            <p>
              Il contratto si intende concluso al momento della conferma dell'ordine
              da parte del Venditore tramite e-mail. Il Venditore si riserva il
              diritto di non accettare ordini incompleti, errati, o provenienti da
              clienti con i quali sussistano contenziosi.
            </p>
          ),
        },
        {
          title: "4. Pagamenti",
          body: (
            <p>
              Sono accettati i seguenti metodi di pagamento: bonifico bancario,
              carte di credito (Visa, Mastercard, Amex), PayPal, contrassegno (con
              maggiorazione). Per i clienti business confermati è possibile attivare
              il pagamento differito a 30/60/90 giorni con riba bancaria.
            </p>
          ),
        },
        {
          title: "5. Spedizione e consegna",
          body: (
            <p>
              I tempi di consegna indicati sono puramente indicativi e si intendono
              decorrenti dalla data di conferma dell'ordine. Eventuali ritardi
              imputabili al corriere o a cause di forza maggiore non comportano
              responsabilità per il Venditore. Si rinvia alla pagina{" "}
              <a href="/spedizioni-resi">Spedizioni e Resi</a> per i dettagli.
            </p>
          ),
        },
        {
          title: "6. Garanzia",
          body: (
            <p>
              Tutti i prodotti sono coperti da garanzia legale di conformità della
              durata di 24 mesi per i consumatori e 12 mesi per gli acquirenti
              professionali, salvo diversa indicazione. La garanzia non si applica in
              caso di uso improprio, manomissione o installazione errata.
            </p>
          ),
        },
        {
          title: "7. Diritto di recesso",
          body: (
            <p>
              Il consumatore ha diritto di recedere dal contratto entro 14 giorni
              dalla ricezione del prodotto, secondo le modalità descritte nella
              pagina <a href="/spedizioni-resi">Spedizioni e Resi</a>. Il diritto di
              recesso è escluso per i prodotti realizzati su misura o personalizzati.
            </p>
          ),
        },
        {
          title: "8. Limitazione di responsabilità",
          body: (
            <p>
              Il Venditore non potrà essere ritenuto responsabile per danni diretti o
              indiretti derivanti dall'uso o dall'impossibilità di uso dei prodotti
              acquistati, salvo i casi di dolo o colpa grave. La responsabilità è
              comunque limitata al valore del prodotto acquistato.
            </p>
          ),
        },
        {
          title: "9. Foro competente",
          body: (
            <p>
              Per qualsiasi controversia relativa all'interpretazione o all'esecuzione
              dei presenti Termini è competente in via esclusiva il Foro di Vicenza,
              salvo la competenza inderogabile del Foro del consumatore prevista
              dalla legge.
            </p>
          ),
        },
      ]}
    />
  )
}
