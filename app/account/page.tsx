import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Headphones,
  ArrowRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Area riservata — Login & Registrazione",
  description:
    "Accedi al tuo account Ecatura per gestire ordini, indirizzi, fatturazione e listini riservati B2B.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: true },
}

export default function AccountPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Area personale"
          title="Accedi o registrati"
          description="Gestisci ordini, indirizzi e fatturazione da un'unica area sicura. Per i partner B2B sono disponibili listini scontati e pagamento differito."
          breadcrumbs={[{ label: "Account" }]}
        />

        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-6">
            {/* Login */}
            <div className="reveal-left rounded-lg border border-border bg-card p-7 md:p-9">
              <span className="eyebrow mb-3">Accedi</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                Hai già un account?
                <span className="brand-dot-lg" aria-hidden="true" />
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Inserisci le tue credenziali per accedere alla tua area riservata.
              </p>

              <form className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-3 rounded-md bg-background border border-border focus:border-primary outline-none text-base"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-foreground uppercase tracking-wider"
                    >
                      Password
                    </label>
                    <Link
                      href="#"
                      className="text-xs text-primary hover:underline"
                    >
                      Password dimenticata?
                    </Link>
                  </div>
                  <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-3 rounded-md bg-background border border-border focus:border-primary outline-none text-base"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-border accent-primary"
                  />
                  Ricordami su questo dispositivo
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                >
                  Accedi all'account
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Register */}
            <div className="reveal-right rounded-lg border border-border bg-secondary text-secondary-foreground p-7 md:p-9 relative overflow-hidden bracket-corners">
              <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden="true" />

              <div className="relative">
                <div className="section-num mb-3">Sei nuovo?</div>
                <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                  Crea il tuo account in 30 secondi
                  <span className="brand-dot-lg" aria-hidden="true" />
                </h2>
                <p className="mt-2 text-sm text-on-dark">
                  Sblocchi tracciamento ordini, lista preferiti e accesso ai listini
                  riservati.
                </p>

                <ul className="mt-7 space-y-3">
                  {[
                    {
                      Icon: Truck,
                      t: "Tracciamento ordini in tempo reale",
                    },
                    {
                      Icon: CreditCard,
                      t: "Pagamento differito 30/60gg per business",
                    },
                    {
                      Icon: ShieldCheck,
                      t: "Storico ordini e fatture sempre disponibili",
                    },
                    {
                      Icon: Headphones,
                      t: "Supporto tecnico prioritario via WhatsApp",
                    },
                  ].map(({ Icon, t }) => (
                    <li key={t} className="flex items-start gap-3 text-sm">
                      <div className="shrink-0 h-8 w-8 rounded-md bg-primary-bright text-primary-foreground flex items-center justify-center">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-on-dark leading-snug pt-1">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#"
                  className="hover-shift mt-8 inline-flex items-center gap-2 px-6 py-4 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors w-full justify-center"
                >
                  Crea account gratuito
                  <ArrowRight className="h-4 w-4 shift" />
                </Link>

                <p className="mt-5 text-xs text-on-dark-muted text-center">
                  Sei un'azienda?{" "}
                  <Link
                    href="/contatti"
                    className="text-primary-bright underline underline-offset-4"
                  >
                    Richiedi un account business riservato
                  </Link>
                </p>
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
