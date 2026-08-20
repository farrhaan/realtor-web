import { listings } from "@/data/listings"
import type { Listing, ListingFilters, SortOption } from "@/types/listing"

export function listingSlug(listing: Listing): string {
  return listing.id.replace(/^l-/, "")
}

export function listingTitle(listing: Listing): string {
  return `${listing.propertyType} on ${listing.location.address.split(",")[0]}`
}

export async function getListingBySlug(slug: string): Promise<Listing | undefined> {
  return (await listings).find((listing: Listing) => listingSlug(listing) === slug)
}

export async function filterListings(filters: ListingFilters): Promise<Listing[]> {
  const allListings = await listings
  return allListings.filter((listing) => {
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
      const haystack = `${listing.location.address} ${listing.location.city} ${listing.location.neighborhood} ${listing.propertyType}`.toLowerCase()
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

export async function getFeaturedListings(limit = 6): Promise<Listing[]> {
  const allListings = await listings
  return sortListings(allListings, "recommended").slice(0, limit)
}

export async function getRelatedListings(listing: Listing, limit = 3): Promise<Listing[]> {
  const allListings = await listings
  return allListings
    .filter((item) => item.id !== listing.id && item.category === listing.category)
    .slice(0, limit)
}
