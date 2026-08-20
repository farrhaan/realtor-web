"use client"

import { useEffect, useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { PropertyCard } from "@/components/property-card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { filterListings, sortListings } from "@/lib/listings"
import type { Listing, ListingCategory, SortOption, TransactionType } from "@/types/listing"

const priceRanges = [
  { label: "Any Price", min: undefined, max: undefined },
  { label: "Under $1M", min: undefined, max: 999_999 },
  { label: "$1M – $2M", min: 1_000_000, max: 2_000_000 },
  { label: "$2M – $4M", min: 2_000_000, max: 4_000_000 },
  { label: "$4M+", min: 4_000_000, max: undefined },
]

const sortLabels: Record<string, string> = {
  recommended: "Recommended",
  newest: "Newest Build",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
}

interface ListingsExplorerProps {
  defaultTransactionType?: TransactionType
  defaultCategory?: ListingCategory
  lockTransactionType?: boolean
  lockCategory?: boolean
}

export function ListingsExplorer({
  defaultTransactionType,
  defaultCategory,
  lockTransactionType,
  lockCategory,
  listings,
}: ListingsExplorerProps & { listings: Listing[] }) {
  const [query, setQuery] = useState("")
  const [transactionType, setTransactionType] = useState<TransactionType | "all">(
    defaultTransactionType ?? "all",
  )
  const [category, setCategory] = useState<ListingCategory | "all">(defaultCategory ?? "all")
  const [priceRange, setPriceRange] = useState(priceRanges[0].label)
  const [sort, setSort] = useState<SortOption>("recommended")

  const [results, setResults] = useState<Listing[]>(listings)

  // useEffect(() => {
  //   const range = priceRanges.find((item) => item.label === priceRange) ?? priceRanges[0]
  //   const filtered = filterListings({
  //     query: query || undefined,
  //     transactionType: transactionType === "all" ? undefined : transactionType,
  //     category: category === "all" ? undefined : category,
  //     minPrice: range.min,
  //     maxPrice: range.max,
  //   })
  //   void sortListings(filtered, sort).then(setResults)
  // }, [query, transactionType, category, priceRange, sort])

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
      {/* <div className="flex flex-col gap-4 border-b border-border pb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          {!lockTransactionType && (
            <ToggleGroup
              value={[transactionType]}
              onValueChange={(value) => {
                const next = value[0] as TransactionType | "all" | undefined
                if (next) setTransactionType(next)
              }}
              className="inline-flex"
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              <ToggleGroupItem value="sale">For Sale</ToggleGroupItem>
              <ToggleGroupItem value="lease">For Lease</ToggleGroupItem>
            </ToggleGroup>
          )}
          {!lockCategory && (
            <ToggleGroup
              value={[category]}
              onValueChange={(value) => {
                const next = value[0] as ListingCategory | "all" | undefined
                if (next) setCategory(next)
              }}
              className="inline-flex"
            >
              <ToggleGroupItem value="all">All Types</ToggleGroupItem>
              <ToggleGroupItem value="residential">Residential</ToggleGroupItem>
              <ToggleGroupItem value="commercial">Commercial</ToggleGroupItem>
            </ToggleGroup>
          )}
        </div>
        <span className="text-sm text-muted-foreground">
          {results.length} {results.length === 1 ? "property" : "properties"}
        </span>
      </div>

      <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center">
        <InputGroup className="md:max-w-sm">
          <InputGroupInput
            placeholder="Search by neighbourhood, address, or type"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>

        <Select value={priceRange} onValueChange={(value) => setPriceRange(value as string)}>
          <SelectTrigger className="w-full md:w-48">
            <SlidersHorizontal className="text-muted-foreground" />
            <SelectValue>{(value: string) => value}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {priceRanges.map((range) => (
                <SelectItem key={range.label} value={range.label}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(value) => setSort(value as SortOption)}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Sort">{(value: string) => sortLabels[value] ?? value}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="recommended">Recommended</SelectItem>
              <SelectItem value="newest">Newest Build</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div> */}

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((listing) => (
            <PropertyCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search />
            </EmptyMedia>
            <EmptyTitle>No properties match your search</EmptyTitle>
            <EmptyDescription>Try adjusting your filters or search terms.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}
