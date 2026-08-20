import { Hero } from "@/components/sections/hero"
import { StatsBar } from "@/components/sections/stats-bar"
import { FeaturedListings } from "@/components/sections/featured-listings"
import { ServiceBlocks } from "@/components/sections/service-blocks"
import { AboutTeaser } from "@/components/sections/about-teaser"
import { WhyChoose } from "@/components/sections/why-choose"
import { MarketAreasSection } from "@/components/sections/market-areas"
import { TestimonialsPreview } from "@/components/sections/testimonials-preview"
import { CtaBanner } from "@/components/sections/cta-banner"
import { getListings } from "@/lib/ddf/listings"

export default async function Home() {
  const listingsData = await getListings()

  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturedListings listings={listingsData.listings} />
      <ServiceBlocks />
      <AboutTeaser />
      <WhyChoose />
      <MarketAreasSection />
      <TestimonialsPreview />
      <CtaBanner
        eyebrow="Ready When You Are"
        title="Let's talk about your next move"
        description="Whether you're buying, selling, or simply exploring your options, a conversation costs nothing and often changes everything."
        primaryLabel="Get a Free Home Evaluation"
        primaryHref="/home-evaluation"
        secondaryLabel="Contact Makdas"
        secondaryHref="/contact"
      />
    </>
  )
}
