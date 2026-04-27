import Link from "next/link"
import { ArrowRight, Search, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative bg-secondary text-secondary-foreground on-dark min-h-[70vh] flex items-center overflow-hidden">
        {/* Blueprint backdrop */}
        <div
          className="absolute inset-0 blueprint-dots opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-1/3 h-1.5 bg-primary-bright"
          aria-hidden="true"
        />
        {/* Industrial corner marks */}
        <div className="hidden md:block absolute top-6 left-6 text-on-dark-muted text-mono-tag z-10" aria-hidden="true">
          ERR<span className="text-primary-bright mx-1">·</span>404
        </div>
        <div className="hidden md:block absolute top-6 right-6 text-on-dark-muted text-mono-tag z-10" aria-hidden="true">
          NOT<span className="text-primary-bright mx-1">·</span>FOUND
        </div>

        <div className="relative mx-auto max-w-2xl px-6 py-20 text-center">
          <div className="stamp-badge text-primary-bright mb-8" style={{ borderColor: "rgba(125,170,255,0.45)" }}>
            <span aria-hidden="true" className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]" />
            Pagina non trovata
          </div>

          <div className="text-display-xl text-primary-bright leading-none tabular">
            404
          </div>

          <h1 className="text-display-md mt-5 text-pretty">
            Questo ricambio non è dove pensavi
            <span className="brand-dot-lg" aria-hidden="true" />
          </h1>
          <p className="mt-4 text-on-dark leading-relaxed prose-readable mx-auto">
            La pagina che cerchi non esiste o è stata spostata. Ma il pezzo che ti serve
            quasi certamente è nel nostro catalogo di oltre 15.000 ricambi.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Vai al catalogo
            </Link>
            <a
              href="tel:+393533296926"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border-2 border-white/20 text-on-dark font-bold hover:bg-white/5 hover:border-primary-bright transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Chiama un tecnico
            </a>
          </div>
          <Link
            href="/"
            className="link-underline inline-flex items-center gap-2 mt-8 text-sm text-on-dark-muted hover:text-primary-bright"
          >
            Torna alla home
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
