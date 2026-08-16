import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PropertyCard } from "@/components/property-card"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { getFeaturedListings } from "@/lib/listings"

export function FeaturedListings() {
  const listings = getFeaturedListings(3)

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Current Listings"
          title="A curated selection of exceptional homes"
          description="Handpicked properties across Toronto's most desirable neighbourhoods, from waterfront condos to Forest Hill estates."
        />
        <Button
          variant="outline"
          size="lg"
          className="shrink-0"
          render={<Link href="/listings" />}
          nativeButton={false}
        >
          View All Listings
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <PropertyCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  )
}
