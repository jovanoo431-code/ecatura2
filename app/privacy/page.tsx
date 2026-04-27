import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR).",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Informativa privacy"
      title="Privacy Policy"
      description="Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR)."
      breadcrumbLabel="Privacy"
      updatedAt="01 marzo 2026"
      sections={[
        {
          title: "Titolare del trattamento",
          body: (
            <>
              <p>
                Il titolare del trattamento dei dati è{" "}
                <strong>Group C.S. Noleggi s.r.l.</strong>, con sede legale in Via dei
                Salgari 1, 36016 Thiene (VI), P.IVA 04123450249.
              </p>
              <p>
                Per qualsiasi richiesta relativa alla privacy puoi scriverci a{" "}
                <a href="mailto:privacy@ecatura.it">privacy@ecatura.it</a>.
              </p>
            </>
          ),
        },
        {
          title: "Tipologie di dati raccolti",
          body: (
            <>
              <p>Raccogliamo le seguenti categorie di dati personali:</p>
              <ul>
                <li>Dati anagrafici e di contatto (nome, cognome, email, telefono, indirizzo)</li>
                <li>Dati di fatturazione (P.IVA, codice fiscale, ragione sociale)</li>
                <li>Dati relativi all'ordine (prodotti acquistati, importi, modalità di pagamento)</li>
                <li>Dati di navigazione (indirizzo IP, cookie tecnici e analitici, log di sistema)</li>
                <li>Dati forniti volontariamente tramite form, chat o richieste di preventivo</li>
              </ul>
            </>
          ),
        },
        {
          title: "Finalità e basi giuridiche del trattamento",
          body: (
            <>
              <p>I dati sono trattati per le seguenti finalità:</p>
              <ul>
                <li>Gestione dell'ordine, della spedizione e del rapporto contrattuale (art. 6.1.b GDPR)</li>
                <li>Adempimento di obblighi fiscali, contabili e di legge (art. 6.1.c GDPR)</li>
                <li>Invio di comunicazioni commerciali, previo consenso (art. 6.1.a GDPR)</li>
                <li>Analisi statistiche e miglioramento del servizio (art. 6.1.f GDPR — legittimo interesse)</li>
              </ul>
            </>
          ),
        },
        {
          title: "Modalità del trattamento",
          body: (
            <p>
              Il trattamento avviene con strumenti elettronici e cartacei, adottando
              misure tecniche e organizzative idonee a garantire la sicurezza e la
              riservatezza dei dati, in conformità con quanto previsto dall'art. 32
              GDPR.
            </p>
          ),
        },
        {
          title: "Conservazione dei dati",
          body: (
            <ul>
              <li>Dati relativi agli ordini: 10 anni (obblighi fiscali)</li>
              <li>Dati di marketing: fino a revoca del consenso</li>
              <li>Cookie analitici: massimo 14 mesi</li>
              <li>Log di accesso: 12 mesi</li>
            </ul>
          ),
        },
        {
          title: "Comunicazione e trasferimento dei dati",
          body: (
            <p>
              I dati possono essere comunicati a soggetti terzi che svolgono attività
              connesse e strumentali (corrieri, processori di pagamento, fornitori IT,
              consulenti contabili e legali), nominati responsabili del trattamento ex
              art. 28 GDPR. Nessun dato viene trasferito al di fuori dello Spazio
              Economico Europeo senza adeguate garanzie.
            </p>
          ),
        },
        {
          title: "Diritti dell'interessato",
          body: (
            <>
              <p>Ai sensi degli artt. 15-22 GDPR hai il diritto di:</p>
              <ul>
                <li>Accedere ai tuoi dati personali</li>
                <li>Richiederne rettifica, aggiornamento o cancellazione</li>
                <li>Opporsi al trattamento o richiederne la limitazione</li>
                <li>Ricevere i dati in formato strutturato (portabilità)</li>
                <li>Revocare il consenso in qualsiasi momento</li>
                <li>Proporre reclamo al Garante per la protezione dei dati personali</li>
              </ul>
              <p>
                Per esercitare i tuoi diritti, scrivi a{" "}
                <a href="mailto:privacy@ecatura.it">privacy@ecatura.it</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  )
}
