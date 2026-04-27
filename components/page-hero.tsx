import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface Crumb {
  label: string
  href?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: Crumb[]
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
      <div className="absolute inset-0 blueprint-dots opacity-50 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 right-0 w-1/3 h-1.5 bg-primary-bright"
        aria-hidden="true"
      />
      <div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary-bright/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs text-on-dark-muted flex-wrap">
              <li>
                <Link href="/" className="hover:text-primary-bright transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 opacity-40" />
                  {c.href && i < breadcrumbs.length - 1 ? (
                    <Link href={c.href} className="hover:text-primary-bright transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-on-dark">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <div className="section-num mb-5">
            {eyebrow}
          </div>
        )}
        <h1 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance max-w-4xl">
          {title}
          <span className="brand-dot-lg" aria-hidden="true" />
        </h1>
        {description && (
          <p className="reveal mt-5 text-lg text-on-dark max-w-3xl text-pretty leading-relaxed" data-delay="120">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
