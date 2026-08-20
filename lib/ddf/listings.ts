import "server-only"

import { ddfFetch } from "./client"
import { normalizeDdfListing } from "./normalize"

import type { DdfProperty } from "@/types/ddf"
import type {
    ListingFilters,
    ListingSearchResult,
    Listing,
    SortOption,
} from "@/types/listing"

interface DdfPropertyResponse {
    value: DdfProperty[]
    "@odata.count"?: number
    "@odata.nextLink"?: string
}

export interface GetListingsOptions {
    filters?: ListingFilters
    page?: number
    pageSize?: number
    sort?: SortOption
}

function getDdfOrderBy(
    sort: SortOption
): string | undefined {
    switch (sort) {
        case "newest":
            return "ModificationTimestamp desc"

        case "price-asc":
            return "ListPrice asc"

        case "price-desc":
            return "ListPrice desc"

        case "recommended":
        default:
            return "ModificationTimestamp desc"
    }
}

function buildDdfFilter(
    filters: ListingFilters
): string | undefined {
    const conditions: string[] = []

    if (filters.status) {
        conditions.push(
            `StandardStatus eq '${escapeODataString(filters.status)}'`
        )
    }

    if (filters.minPrice !== undefined) {
        conditions.push(
            `ListPrice ge ${filters.minPrice}`
        )
    }

    if (filters.maxPrice !== undefined) {
        conditions.push(
            `ListPrice le ${filters.maxPrice}`
        )
    }

    if (filters.minBedrooms !== undefined) {
        conditions.push(
            `BedroomsTotal ge ${filters.minBedrooms}`
        )
    }

    if (filters.maxBedrooms !== undefined) {
        conditions.push(
            `BedroomsTotal le ${filters.maxBedrooms}`
        )
    }

    if (filters.minBathrooms !== undefined) {
        conditions.push(
            `BathroomsTotalInteger ge ${filters.minBathrooms}`
        )
    }

    if (filters.maxBathrooms !== undefined) {
        conditions.push(
            `BathroomsTotalInteger le ${filters.maxBathrooms}`
        )
    }

    if (filters.city) {
        conditions.push(
            `City eq '${escapeODataString(filters.city)}'`
        )
    }

    if (filters.neighborhood) {
        conditions.push(
            `SubdivisionName eq '${escapeODataString(
                filters.neighborhood
            )}'`
        )
    }

    if (filters.propertyType) {
        conditions.push(
            `PropertySubType eq '${escapeODataString(
                filters.propertyType
            )}'`
        )
    }

    if (filters.minSqft !== undefined) {
        conditions.push(
            `LivingArea ge ${filters.minSqft}`
        )
    }

    if (filters.maxSqft !== undefined) {
        conditions.push(
            `LivingArea le ${filters.maxSqft}`
        )
    }

    return conditions.length
        ? conditions.join(" and ")
        : undefined
}

function escapeODataString(
    value: string
): string {
    return value.replace(/'/g, "''")
}

/**
 * Fetch listings from DDF and normalize them
 * into the application's Listing model.
 */
export async function getListings(
    options: GetListingsOptions = {}
): Promise<ListingSearchResult> {
    const {
        filters = {},
        page = 1,
        pageSize = 20,
        sort = "recommended",
    } = options

    const skip = (page - 1) * pageSize

    const params = new URLSearchParams()

    // // Pagination
    // params.set("$top", String(pageSize))
    // params.set("$skip", String(skip))

    // // Ask DDF for total result count
    // params.set("$count", "true")

    // // Sorting
    // const orderBy = getDdfOrderBy(sort)

    // if (orderBy) {
    //     params.set("$orderby", orderBy)
    // }

    // // Filters
    // const filter = buildDdfFilter(filters)

    // if (filter) {
    //     params.set("$filter", `${filter} and ListAgentKey eq '${process.env.DDF_AGENT_KEY}'`)
    // } else {
    //     params.set("$filter", `ListAgentKey eq '${process.env.DDF_AGENT_KEY}'`)
    // }

    params.set("$filter", `ListAgentKey eq '${process.env.AGENT_KEY}'`)

    const data = await ddfFetch<DdfPropertyResponse>(
        `/Property?${params.toString()}`,
        {
            next: {
                revalidate: 300,
                tags: ["ddf-listings"],
            },
        }
    )

    console.log("!!!!!!!!!!DDF Response Data:", data["@odata.count"], "!!!!!!!!!!!!!!") // Debugging line

    const listings: Listing[] = data.value.map(
        normalizeDdfListing
    )

    const total = data["@odata.count"] ?? listings.length

    const totalPages =
        Math.ceil(total / pageSize)

    return {
        listings,
        total,
        page,
        pageSize,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
    }
}