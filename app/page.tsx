import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { BrandsBar } from "@/components/brands-bar"
import { StatsBar } from "@/components/stats-bar"
import { CategoriesGrid } from "@/components/categories-grid"
import { MachineTypes } from "@/components/machine-types"
import { FeaturedProducts } from "@/components/featured-products"
import { WhyChoose } from "@/components/why-choose"
import { ProcessSteps } from "@/components/process-steps"
import { Testimonials } from "@/components/testimonials"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { JsonLd } from "@/components/json-ld"
import { homeGraph } from "@/lib/structured-data"

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <BrandsBar />
        <StatsBar />
        <CategoriesGrid />
        <MachineTypes />
        <FeaturedProducts />
        <WhyChoose />
        <ProcessSteps />
        <Testimonials />
        <CtaSection />
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
