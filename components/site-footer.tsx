import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Truck,
  Headphones,
  ShieldCheck,
  CreditCard,
  ArrowRight,
} from "lucide-react"

/* Curated to 6 visible top categories + "Vedi tutte" link */
const shopLinks: ReadonlyArray<readonly [string, string]> = [
  ["Batterie e caricabatterie", "/categoria/batterie-caricabatterie/"],
  ["Filtri", "/categoria/filtri/"],
  ["Joystick e controllo", "/categoria/joystick-scatole-di-controllo/"],
  ["Parti idrauliche", "/categoria/parti-idrauliche/"],
  ["Parti del motore", "/categoria/parti-del-motore/"],
  ["Ruote e pneumatici", "/categoria/ruote-pneumatici/"],
]

const companyLinks: ReadonlyArray<readonly [string, string]> = [
  ["Chi siamo", "/chi-siamo"],
  ["Blog e guide", "/blog"],
  ["Contatti", "/contatti"],
  ["Richiedi preventivo", "/richiedi-preventivo"],
  ["Spedizioni e resi", "/spedizioni-resi"],
  ["FAQ", "/faq"],
]

const brandLinks: ReadonlyArray<readonly [string, string]> = [
  ["Ricambi Genie", "/brand/genie"],
  ["Ricambi JLG", "/brand/jlg"],
  ["Ricambi Haulotte", "/brand/haulotte"],
  ["Ricambi Manitou", "/brand/manitou"],
  ["Ricambi Skyjack", "/brand/skyjack"],
]

const legalLinks: ReadonlyArray<readonly [string, string]> = [
  ["Termini", "/termini"],
  ["Privacy", "/privacy"],
  ["Cookie", "/cookie"],
]

const trustItems = [
  { Icon: Truck, title: "Spedizione 24/48h", desc: "In tutta Italia" },
  { Icon: ShieldCheck, title: "Qualità garantita", desc: "Originali e alternativi" },
  { Icon: Headphones, title: "Supporto tecnico", desc: "Lun–Ven 8:30–18:00" },
  { Icon: CreditCard, title: "Pagamenti sicuri", desc: "Carta, PayPal, Bonifico" },
] as const

export function SiteFooter() {
  return (
    <footer
      className="bg-secondary text-secondary-foreground on-dark"
      aria-label="Piè di pagina"
    >
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map(({ Icon, title, desc }) => (
              <li key={title} className="flex items-start gap-3">
                <div
                  className="h-10 w-10 rounded-md bg-primary-bright/15 border border-primary-bright/30 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5 text-primary-bright" />
                </div>
                <div>
                  <div className="text-sm font-semibold leading-tight">{title}</div>
                  <div className="text-xs text-on-dark-muted mt-0.5">{desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center mb-6" aria-label="Ecatura — Home">
              <img
                src="/ecatura-logo.svg"
                alt="Ecatura"
                width={200}
                height={28}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-on-dark leading-relaxed max-w-sm prose-readable">
              Specialisti in ricambi per piattaforme aeree e mezzi di sollevamento.
              Da oltre 17 anni al fianco di professionisti, officine e aziende di
              noleggio.
            </p>

            <div
              className="mt-5 stamp-badge"
              style={{
                borderColor: "rgba(125,170,255,0.45)",
                color: "var(--primary-bright)",
              }}
            >
              <span
                aria-hidden="true"
                className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]"
              />
              Original Parts · Since 2008
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary-bright shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-on-dark not-italic">
                  Group C.S. Noleggi s.r.l.
                  <br />
                  Via Santa Rosa 29, 36016 Thiene (VI) — Italia
                </span>
              </li>
              <li>
                <a
                  href="tel:+393533296926"
                  className="flex items-center gap-3 text-on-dark hover:text-primary-bright transition-colors tabular"
                >
                  <Phone className="h-4 w-4 text-primary-bright shrink-0" aria-hidden="true" />
                  +39 353 3296 926
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ecatura.it"
                  className="flex items-center gap-3 text-on-dark hover:text-primary-bright transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary-bright shrink-0" aria-hidden="true" />
                  info@ecatura.it
                </a>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <nav aria-labelledby="footer-shop" className="md:col-span-3">
            <h3
              id="footer-shop"
              className="text-eyebrow text-primary-bright mb-5 flex items-center gap-2"
            >
              Shop per categoria
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="hover-shift link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-primary-bright mt-1"
                >
                  Vedi tutte le categorie
                  <ArrowRight className="h-3.5 w-3.5 shift" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          {/* Brand */}
          <nav aria-labelledby="footer-brand" className="md:col-span-2">
            <h3
              id="footer-brand"
              className="text-eyebrow text-primary-bright mb-5 flex items-center gap-2"
            >
              Brand
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {brandLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-labelledby="footer-company" className="md:col-span-3">
            <h3
              id="footer-company"
              className="text-eyebrow text-primary-bright mb-5 flex items-center gap-2"
            >
              Azienda
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-eyebrow text-primary-bright mb-3">Newsletter</h4>
              <p className="text-sm text-on-dark mb-3 prose-readable">
                Sconti esclusivi e novità sui ricambi.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-2"
                aria-describedby="newsletter-help"
                action="/api/newsletter"
                method="post"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email per la newsletter
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  placeholder="La tua email"
                  className="flex-1 px-3 py-2.5 rounded-md bg-white/5 border border-white/15 text-sm text-on-dark placeholder:text-white/40 focus:border-primary-bright outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-md bg-primary-bright text-primary-foreground font-semibold text-sm hover:bg-white hover:text-primary transition-colors"
                >
                  Iscriviti
                </button>
              </form>
              <p id="newsletter-help" className="text-xs text-on-dark-muted mt-2">
                Iscrivendoti accetti la nostra{" "}
                <Link href="/privacy" className="underline hover:text-primary-bright">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-dark-muted">
          <p>
            © {new Date().getFullYear()} Ecatura — Group C.S. Noleggi s.r.l. · P.IVA
            00000000000 · Tutti i diritti riservati
          </p>
          <ul className="flex items-center gap-5">
            {legalLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-primary-bright transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
