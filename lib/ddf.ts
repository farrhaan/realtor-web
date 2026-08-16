/**
 * DDF (CREA Data Distribution Facility) abstraction layer.
 *
 * This module defines the interface the UI consumes for listing data.
 * All functions currently read from local dummy data. When the CREA DDF
 * API is connected, only the implementations below need to change —
 * the function signatures and normalized `Listing` shape should remain stable.
 */
import { listings } from "@/data/listings"
import type { Listing, ListingFilters, SortOption } from "@/types/listing"

export async function getListings(): Promise<Listing[]> {
  return listings
}

export async function getListing(id: string): Promise<Listing | undefined> {
  return listings.find((listing) => listing.id === id)
}

export async function getFeaturedListings(limit = 6): Promise<Listing[]> {
  return listings.filter((listing) => listing.featured).slice(0, limit)
}

export async function getSimilarListings(listing: Listing, limit = 4): Promise<Listing[]> {
  return listings
    .filter(
      (l) =>
        l.id !== listing.id &&
        l.category === listing.category &&
        l.status === "active",
    )
    .slice(0, limit)
}

export async function searchListings(filters: ListingFilters, sort: SortOption = "recommended"): Promise<Listing[]> {
  let results = listings.filter((listing) => {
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
      const haystack = `${listing.address} ${listing.neighborhood} ${listing.city} ${listing.mlsNumber}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })

  switch (sort) {
    case "price-asc":
      results = [...results].sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      results = [...results].sort((a, b) => b.price - a.price)
      break
    case "newest":
      results = [...results].reverse()
      break
    default:
      break
  }

  return results
}
