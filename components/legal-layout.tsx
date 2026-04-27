import { PageHero } from "@/components/page-hero"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"

interface Section {
  title: string
  body: React.ReactNode
}

interface LegalLayoutProps {
  eyebrow: string
  title: string
  description?: string
  updatedAt: string
  breadcrumbLabel: string
  sections: Section[]
}

export function LegalLayout({
  eyebrow,
  title,
  description,
  updatedAt,
  breadcrumbLabel,
  sections,
}: LegalLayoutProps) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow={eyebrow}
          title={title}
          description={description}
          breadcrumbs={[{ label: breadcrumbLabel }]}
        />

        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="reveal text-sm text-muted-foreground border-b border-border pb-5 mb-10">
              Ultimo aggiornamento: <strong>{updatedAt}</strong>
            </div>
            <div className="space-y-12">
              {sections.map((s, i) => (
                <section key={s.title} id={`s-${i + 1}`} className="reveal" data-delay={`${i * 60}`}>
                  <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight mb-4 flex items-baseline gap-3">
                    <span
                      className="inline-block h-2 w-2 bg-primary rounded-[2px]"
                      aria-hidden="true"
                    />
                    {s.title}
                  </h2>
                  <div className="prose prose-neutral max-w-none text-foreground/80 leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_li]:text-foreground/80 [&_strong]:text-foreground [&_a]:text-primary [&_a]:underline">
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
