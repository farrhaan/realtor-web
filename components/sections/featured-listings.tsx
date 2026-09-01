"use client"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PropertyCard } from "@/components/property-card"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import type { Listing } from "@/types/listing"
import { useEffect, useState } from "react"
export function FeaturedListings(
  { listings }: { listings: Listing[] }
) {
  const filters = [
    { key: "all", label: "All" },
    { key: "for-sale", label: "For Sale" },
    { key: "for-lease", label: "For Lease" },
    { key: "residential", label: "Residential" },
    { key: "commercial", label: "Commercial" },
  ]

  const [activeFilter, setActiveFilter] = useState("all")
  const [filteredListings, setFilteredListings] = useState(listings)

  useEffect(() => {
    const filteredListings = activeFilter === "all"
      ? listings
      : listings.filter((listing) => {
        if (activeFilter === "for-sale") {
          return listing.transactionType === "sale"
        } else if (activeFilter === "for-lease") {
          return listing.transactionType === "lease"
        } else if (activeFilter === "residential") {
          return listing.category === "residential"
        } else if (activeFilter === "commercial") {
          return listing.category === "commercial"
        }
        return true
      })
    setFilteredListings(filteredListings)
  }, [activeFilter, listings])

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Featured Listings"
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
          View All Properties
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* render filters All | For Sale | For Lease | Residential | Commercial using listing.transactionType and listing.category */}

        <div className="flex flex-wrap gap-2">
          {filters.map((filter, key) => (
            <Button
              key={key}
              variant={activeFilter === filter.key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {filteredListings.map((listing, key) => (
          <PropertyCard key={key} listing={listing} />
        ))}
      </div>
    </section>
  )
}
