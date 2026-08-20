import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { ProcessSteps } from "@/components/sections/process-steps"
import { ListingsExplorer } from "@/components/listings-explorer"
import { WhyChoose } from "@/components/sections/why-choose"
import { CtaBanner } from "@/components/sections/cta-banner"
import { getListings } from "@/lib/ddf/listings"

export const metadata: Metadata = {
  title: "Lease Commercial",
  description: "Explore office, retail, and industrial space for lease across Toronto and the GTA with Makdas Chaudhry.",
}

const steps = [
  {
    title: "Scope",
    description: "Define your space requirements, headcount, location priorities, and target occupancy date.",
  },
  {
    title: "Shortlist",
    description: "Curated tours of office, retail, and industrial space that fit your operational needs.",
  },
  {
    title: "Negotiate",
    description: "Lease term negotiation, tenant improvement allowances, and rate benchmarking against the market.",
  },
  {
    title: "Move In",
    description: "Coordination through lease execution and buildout so your team can move in on schedule.",
  },
]

export default async function LeaseCommercialPage() {
  const listingsData = await getListings();
  const commercialListings = listingsData.listings.filter((listing) => listing.category === "commercial");
  const leaseListings = commercialListings.filter((listing) => listing.transactionType === "lease");

  return (
    <>
      <PageBanner
        eyebrow="Lease · Commercial"
        title="Space for your business to grow"
        description="Office, retail, and industrial space for lease across Toronto and the GTA, negotiated on your behalf."
        image="/images/property-01.png"
      />
      <ProcessSteps
        eyebrow="How Leasing Works"
        title="From requirements to move-in"
        description="Commercial leasing has more moving parts than a home search. Here's how Makdas manages the process."
        steps={steps}
      />
      <ListingsExplorer listings={leaseListings} />
      <WhyChoose />
      <CtaBanner
        eyebrow="Ready To Expand"
        title="Let's find your next space"
        description="Share your requirements with Makdas and receive a shortlist of available commercial space."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="Browse All Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
