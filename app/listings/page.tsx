import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { ListingsExplorer } from "@/components/listings-explorer"

export const metadata: Metadata = {
  title: "Listings",
  description: "Browse residential and commercial properties for sale and lease across Toronto and the GTA.",
}

export default function ListingsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Listings"
        title="Every property, one search"
        description="Explore residential and commercial listings for sale and lease across Toronto and the Greater Toronto Area."
        image="/images/property-02.png"
      />
      <ListingsExplorer />
    </>
  )
}
