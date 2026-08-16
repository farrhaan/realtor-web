export type ListingStatus = "active" | "sold" | "leased"
export type TransactionType = "sale" | "lease"
export type ListingCategory = "residential" | "commercial"

export interface Listing {
  id: string
  mlsNumber: string
  status: ListingStatus
  transactionType: TransactionType
  category: ListingCategory
  propertyType: string
  price: number
  address: string
  city: string
  neighborhood: string
  province: string
  postalCode: string
  bedrooms: number
  bathrooms: number
  sqft: number
  parking: number
  yearBuilt?: number
  taxes?: number
  condoFee?: number
  lotSize?: string
  description: string
  features: {
    group: string
    items: string[]
  }[]
  images: string[]
  latitude?: number
  longitude?: number
  featured?: boolean
}

export interface ListingFilters {
  transactionType?: TransactionType
  category?: ListingCategory
  status?: ListingStatus
  minPrice?: number
  maxPrice?: number
  minBedrooms?: number
  minBathrooms?: number
  propertyType?: string
  query?: string
}

export type SortOption = "recommended" | "newest" | "price-asc" | "price-desc"
