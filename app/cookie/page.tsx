import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sui cookie utilizzati dal sito ecatura.it ai sensi del provvedimento del Garante Privacy del 10/06/2021.",
  alternates: { canonical: "/cookie" },
}

export default function CookiePage() {
  return (
    <LegalLayout
      eyebrow="Cookie policy"
      title="Cookie Policy"
      description="Informativa estesa sui cookie e le tecnologie di tracciamento utilizzate sul sito ecatura.it."
      breadcrumbLabel="Cookie"
      updatedAt="01 marzo 2026"
      sections={[
        {
          title: "Cosa sono i cookie",
          body: (
            <p>
              I cookie sono piccoli file di testo che i siti visitati inviano al
              browser dell'utente, dove vengono memorizzati per essere poi ritrasmessi
              al sito alla successiva visita. I cookie permettono al sito di
              riconoscere l'utente e migliorare l'esperienza di navigazione.
            </p>
          ),
        },
        {
          title: "Tipologie di cookie utilizzati",
          body: (
            <>
              <p>
                <strong>Cookie tecnici (sempre attivi):</strong> necessari al
                funzionamento del sito (es. gestione del carrello, login utente,
                preferenze lingua). Non richiedono consenso.
              </p>
              <p>
                <strong>Cookie analitici:</strong> utilizzati per raccogliere
                informazioni in forma anonima sul comportamento degli utenti (es.
                Google Analytics 4). Vengono attivati solo previo consenso.
              </p>
              <p>
                <strong>Cookie di profilazione e marketing:</strong> utilizzati per
                proporre annunci pubblicitari personalizzati (es. Meta Pixel, Google
                Ads). Vengono attivati solo previo consenso.
              </p>
            </>
          ),
        },
        {
          title: "Gestione del consenso",
          body: (
            <p>
              Al primo accesso al sito viene mostrato un banner che consente di
              accettare, rifiutare o personalizzare l'utilizzo dei cookie. Puoi
              modificare le tue preferenze in qualsiasi momento tramite il link
              "Preferenze cookie" presente nel footer del sito.
            </p>
          ),
        },
        {
          title: "Cookie di terze parti",
          body: (
            <ul>
              <li>Google Analytics 4 (analitico)</li>
              <li>Google Ads (marketing)</li>
              <li>Meta Pixel — Facebook/Instagram (marketing)</li>
              <li>Stripe (necessario per i pagamenti)</li>
              <li>YouTube — video embed (marketing)</li>
              <li>Trustpilot (recensioni)</li>
            </ul>
          ),
        },
        {
          title: "Disabilitazione dei cookie dal browser",
          body: (
            <p>
              È possibile disabilitare i cookie direttamente dalle impostazioni del
              proprio browser. Le istruzioni per i principali browser sono
              disponibili sui rispettivi siti ufficiali.
            </p>
          ),
        },
      ]}
    />
  )
}
