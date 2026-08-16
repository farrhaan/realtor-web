import { listings } from "@/data/listings"
import type { Listing, ListingFilters, SortOption } from "@/types/listing"

export function listingSlug(listing: Listing): string {
  return listing.id.replace(/^l-/, "")
}

export function listingTitle(listing: Listing): string {
  return `${listing.propertyType} on ${listing.address.split(",")[0]}`
}

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((listing) => listingSlug(listing) === slug)
}

export function filterListings(filters: ListingFilters): Listing[] {
  return listings.filter((listing) => {
    if (filters.transactionType && listing.transactionType !== filters.transactionType) return false
    if (filters.category && listing.category !== filters.category) return false
    if (filters.status && listing.status !== filters.status) return false
    if (filters.minPrice && listing.price < filters.minPrice) return false
    if (filters.maxPrice && listing.price > filters.maxPrice) return false
    if (filters.minBedrooms && listing.bedrooms < filters.minBedrooms) return false
    if (filters.minBathrooms && listing.bathrooms < filters.minBathrooms) return false
    if (filters.propertyType && listing.propertyType !== filters.propertyType) return false
    if (filters.query) {
      const q = filters.query.toLowerCase()
      const haystack = `${listing.address} ${listing.city} ${listing.neighborhood} ${listing.propertyType}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })
}

export function sortListings(input: Listing[], sort: SortOption): Listing[] {
  const items = [...input]
  switch (sort) {
    case "price-asc":
      return items.sort((a, b) => a.price - b.price)
    case "price-desc":
      return items.sort((a, b) => b.price - a.price)
    case "newest":
      return items.sort((a, b) => (b.yearBuilt ?? 0) - (a.yearBuilt ?? 0))
    default:
      return items.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}

export function getFeaturedListings(limit = 6): Listing[] {
  return sortListings(listings, "recommended").slice(0, limit)
}

export function getRelatedListings(listing: Listing, limit = 3): Listing[] {
  return listings
    .filter((item) => item.id !== listing.id && item.category === listing.category)
    .slice(0, limit)
}
