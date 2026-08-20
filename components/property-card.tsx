import Image from "next/image"
import Link from "next/link"
import { BedDouble, Bath, Ruler } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Listing } from "@/types/listing"
import { formatPrice } from "@/lib/format"
import { listingSlug, listingTitle } from "@/lib/listings"

export function PropertyCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listingSlug(listing)}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0].url || "/placeholder.svg"}
          alt={listingTitle(listing)}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="rounded-sm bg-primary text-primary-foreground">
            {listing.status === "active"
              ? listing.transactionType === "lease"
                ? "For Lease"
                : "For Sale"
              : listing.status === "leased"
                ? "Leased"
                : "Sold"}
          </Badge>
          <Badge className="rounded-sm bg-accent text-primary-foreground">
            {listing.category === "residential" ? "Residential" : "Commercial"}
          </Badge>
          {listing.featured ? (
            <Badge variant="secondary" className="rounded-sm bg-accent text-accent-foreground">
              Featured
            </Badge>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-serif text-2xl text-foreground">{
            listing.category === "residential" ? formatPrice(listing.price, listing.transactionType) : `${formatPrice(listing.lease?.amount ?? 0)}/${listing.lease?.amountPerUnit}`}</p>
        </div>
        <div>
          <h3 className="text-balance font-medium text-foreground">{listingTitle(listing)}</h3>
          <p className="text-sm text-muted-foreground">
            {listing.location.city}
          </p>
        </div>
        <div className="mt-auto flex items-center gap-4 border-t border-border pt-3 text-sm text-muted-foreground">
          {listing.category === "residential" ? (
            <>
              <span className="flex items-center gap-1.5">
                <BedDouble className="size-4" />
                {listing.bedrooms}
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="size-4" />
                {listing.bathrooms}
              </span>
            </>
          ) : null}
          <span className="flex items-center gap-1.5">
            <Ruler className="size-4" />
            {listing.category === "residential"
              ? listing?.livingArea?.value || (listing?.livingArea?.minimum + "-" + listing?.livingArea?.maximum) + " " + listing?.livingArea?.units
              :
              listing?.sqft + " sqft"
            }
          </span>
        </div>
      </div>
    </Link>
  )
}
