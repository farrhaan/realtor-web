import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ListingsExplorer } from "@/components/listings-explorer"
import { WhyChoose } from "@/components/sections/why-choose"
import { CtaBanner } from "@/components/sections/cta-banner"
import { getListings } from "@/lib/ddf/listings"

export const metadata: Metadata = {
  title: "Buy Residential",
  description: "Explore residential homes for sale across Toronto and the GTA with Makdas Chaudhry.",
}

const steps = [
  {
    title: "Discover",
    description: "A private consultation to understand your lifestyle, budget, and must-have neighbourhoods.",
  },
  {
    title: "Tour",
    description: "Curated private showings of homes that match your criteria, with honest, informed feedback.",
  },
  {
    title: "Offer",
    description: "Data-backed pricing strategy and disciplined negotiation to secure the right home on the right terms.",
  },
  {
    title: "Close",
    description: "Coordinated inspections, financing, and closing logistics so nothing falls through the cracks.",
  },
]

export default async function BuyResidentialPage() {
  const listingsData = await getListings();
  const residentialListings = listingsData.listings.filter((listing) => listing.category === "residential");

  return (
    <>
      <PageBanner
        eyebrow="Buy · Residential"
        title="Find your next home in the GTA"
        description="From downtown condos to Forest Hill estates, explore curated residential listings and expert guidance at every step of the search."
        image="/images/property-04.png"
      />
      <ProcessSteps
        eyebrow="How Buying Works"
        title="A guided path to your new address"
        description="Buying a home is a major decision. Here's how Makdas makes the process clear from search to close."
        steps={steps}
      />
      <ListingsExplorer listings={residentialListings} />
      <WhyChoose />
      <CtaBanner
        eyebrow="Ready To Start Looking"
        title="Let's find the right home for you"
        description="Tell Makdas what you're looking for and receive a curated shortlist of homes that match your criteria."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="Browse All Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
