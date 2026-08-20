export type ListingStatus =
  | "active"
  | "sold"
  | "leased"

export type TransactionType =
  | "sale"
  | "lease"

export type ListingCategory =
  | "residential"
  | "commercial"

export interface ListingFeatureGroup {
  group: string
  items: string[]
}

export interface ListingImage {
  url: string
  alt: string
  order: number
  preferred: boolean
}

export interface ListingRoom {
  type: string
  description?: string
  dimensions?: string
  level?: string
  length?: number
  width?: number
  units?: string
}

export interface ListingLocation {
  address: string
  streetNumber?: string
  streetName?: string
  streetSuffix?: string
  unitNumber?: string

  city: string
  province: string
  postalCode?: string
  country?: string

  neighborhood?: string
  region?: string

  latitude?: number
  longitude?: number
}

export interface ListingTax {
  annualAmount?: number
  year?: number
}

export interface ListingLease {
  amount?: number
  amountPerUnit?: string
  totalActualRent?: number
}

export interface ListingLot {
  sizeArea?: number
  sizeDimensions?: string
  features: string[]
  frontage?: number
  frontageUnits?: string
}

export interface ListingParking {
  total?: number
  features: string[]
}

export interface ListingLivingArea {
  value?: number
  minimum?: number
  maximum?: number
  units?: string
}

export interface ListingMetadata {
  listingUrl?: string
  mlsNumber: string

  listedAt?: string
  modifiedAt?: string

  photosCount: number

  listingOffice?: string
  listingOfficeKey?: string
}

export interface Listing {
  id: string

  // MLS / DDF identity
  mlsNumber: string

  // Classification
  status: ListingStatus
  transactionType: TransactionType
  category: ListingCategory
  propertyType: string

  // Pricing
  price: number
  lease?: ListingLease

  // Location
  location: ListingLocation

  // Property basics
  bedrooms: number
  bedroomsAboveGrade?: number
  bedroomsBelowGrade?: number

  bathrooms: number
  bathroomsPartial?: number

  sqft?: number
  livingArea?: ListingLivingArea

  parking?: ListingParking

  yearBuilt?: number

  stories?: number

  // Financial
  taxes?: ListingTax
  condoFee?: number

  // Lot
  lot?: ListingLot

  // Description
  description: string
  directions?: string

  // Features
  features: ListingFeatureGroup[]

  appliances: string[]
  heating: string[]
  cooling: string[]
  flooring: string[]
  basement: string[]
  exteriorFeatures: string[]
  foundationDetails: string[]
  securityFeatures: string[]
  poolFeatures: string[]
  roof: string[]
  fencing: string[]
  waterSource: string[]
  sewer: string[]
  electric: string[]

  // Rooms
  rooms: ListingRoom[]

  // Property-specific information
  businessTypes: string[]
  possibleUses: string[]
  structureTypes: string[]

  zoning?: string
  zoningDescription?: string

  waterBodyName?: string

  fireplace?: {
    hasFireplace: boolean
    total?: number
  }

  // Media
  images: ListingImage[]

  // Coordinates
  latitude?: number
  longitude?: number

  // Misc
  featured?: boolean

  metadata: ListingMetadata
}

export interface ListingFilters {
  transactionType?: TransactionType
  category?: ListingCategory
  status?: ListingStatus

  minPrice?: number
  maxPrice?: number

  minBedrooms?: number
  maxBedrooms?: number

  minBathrooms?: number
  maxBathrooms?: number

  propertyType?: string

  city?: string
  neighborhood?: string

  minSqft?: number
  maxSqft?: number

  query?: string
}

export type SortOption =
  | "recommended"
  | "newest"
  | "price-asc"
  | "price-desc"

export interface ListingSearchResult {
  listings: Listing[]

  total: number

  page: number
  pageSize: number
  totalPages: number

  hasNextPage: boolean
  hasPreviousPage: boolean
}