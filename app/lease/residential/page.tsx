import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ListingsExplorer } from "@/components/listings-explorer"
import { WhyChoose } from "@/components/sections/why-choose"
import { CtaBanner } from "@/components/sections/cta-banner"
import { getListings } from "@/lib/ddf/listings"

export const metadata: Metadata = {
  title: "Lease Residential",
  description: "Explore residential rentals for lease across Toronto and the GTA with Makdas Chaudhry.",
}

const steps = [
  {
    title: "Consult",
    description: "A conversation about your budget, timeline, and the neighbourhoods that fit your lifestyle.",
  },
  {
    title: "Tour",
    description: "Private viewings of rental homes and condos matched to your criteria, scheduled around you.",
  },
  {
    title: "Apply",
    description: "Guidance through applications, references, and lease terms so you can move with confidence.",
  },
  {
    title: "Move In",
    description: "Coordinated key handover and move-in logistics for a smooth start in your new home.",
  },
]

export default async function LeaseResidentialPage() {
  const listingsData = await getListings();
  const residentialListings = listingsData.listings.filter((listing) => listing.category === "residential");
  const leaseListings = residentialListings.filter((listing) => listing.transactionType === "lease");
  return (
    <>
      <PageBanner
        eyebrow="Lease · Residential"
        title="Find your next rental home"
        description="Condos, townhomes, and houses for lease across Toronto and the GTA, matched to your lifestyle and budget."
        image="/images/property-07.png"
      />
      <ProcessSteps
        eyebrow="How Leasing Works"
        title="A smooth path to move-in day"
        description="Renting shouldn't be stressful. Here's how Makdas simplifies the search for tenants."
        steps={steps}
      />
      <ListingsExplorer listings={leaseListings} />
      <WhyChoose />
      <CtaBanner
        eyebrow="Ready To Move"
        title="Let's find your next rental"
        description="Tell Makdas what you're looking for and receive a curated shortlist of available rentals."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="Browse All Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
