import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ListingsExplorer } from "@/components/listings-explorer"
import { WhyChoose } from "@/components/sections/why-choose"
import { CtaBanner } from "@/components/sections/cta-banner"
import { getListings } from "@/lib/ddf/listings"

export const metadata: Metadata = {
  title: "Buy Commercial",
  description: "Explore commercial and investment properties for sale across Toronto and the GTA with Makdas Chaudhry.",
}

const steps = [
  {
    title: "Define",
    description: "Clarify your investment goals, target cap rate, and ideal asset class — office, retail, or industrial.",
  },
  {
    title: "Analyze",
    description: "Underwriting and market comparables so every opportunity is evaluated on the numbers, not the pitch.",
  },
  {
    title: "Acquire",
    description: "Strategic offer structuring and negotiation to protect your position through due diligence.",
  },
  {
    title: "Close",
    description: "Coordination with legal, financing, and inspection teams for a clean, on-schedule closing.",
  },
]

export default async function BuyCommercialPage() {
    const listingsData = await getListings();
    const commercialListings = listingsData.listings.filter((listing) => listing.category === "commercial");

  return (
    <>
      <PageBanner
        eyebrow="Buy · Commercial"
        title="Invest in Toronto's commercial market"
        description="Office, retail, industrial, and mixed-use opportunities across the GTA, evaluated with an investor's eye."
        image="/images/commercial-block.png"
      />
      <ProcessSteps
        eyebrow="How Acquisitions Work"
        title="Disciplined process, informed decisions"
        description="Commercial acquisitions demand rigour. Here's the process Makdas follows on every deal."
        steps={steps}
      />
      <ListingsExplorer listings={commercialListings} />
      <WhyChoose />
      <CtaBanner
        eyebrow="Ready To Invest"
        title="Let's evaluate your next acquisition"
        description="Share your investment criteria with Makdas and receive a shortlist of commercial opportunities across the GTA."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="Browse All Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
