import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  BedDouble,
  Bath,
  Ruler,
  Car,
  Calendar,
  Phone,
  Mail,
  Home,
  MapPin,
  DollarSign,
  ExternalLink,
} from "lucide-react"
import { PropertyInquiryForm } from "@/components/property-inquiry-form"
import { PropertyCard } from "@/components/property-card"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { agent } from "@/data/agent"
import { getListingBySlug, getRelatedListings, listingSlug, listingTitle } from "@/lib/listings"
import { formatPrice } from "@/lib/format"
import { ProductGallery } from "@/components/ui/product-gallery"
import { getListings } from "@/lib/ddf/listings"
import { Listing } from "@/types/listing"

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const listingsData = await getListings();
  const listing = listingsData.listings.find((listing) => listingSlug(listing) === slug)

  const listingImages = listing?.images.map((image) => image.url) ?? []
  if (!listing) notFound()

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ProductGallery images={listingImages} />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-12 md:px-10 lg:grid-cols-3">
        <div className="flex flex-col gap-10 lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-sm bg-primary text-primary-foreground">
                {listing.status === "active"
                  ? listing.transactionType === "lease"
                    ? "For Lease"
                    : "For Sale"
                  : listing.status === "leased"
                    ? "Leased"
                    : "Sold"}
              </Badge>
              <span className="text-xs text-muted-foreground">MLS® {listing.mlsNumber}</span>
            </div>
            <h1 className="mt-3 text-balance font-serif text-4xl leading-[1.1] md:text-5xl">
              {listingTitle(listing)}
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              {listing.location.address}, {listing.location.neighborhood}, {listing.location.city}, {listing.location.province}
            </p>
            <p className="mt-4 font-serif text-3xl text-accent">
              {listing.category === "residential" ? formatPrice(listing.price, listing.transactionType) : `${formatPrice(listing.lease?.amount ?? 0)}/${listing.lease?.amountPerUnit}`}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
            {listing.category === "residential" ? (
              <>
                <Stat icon={BedDouble} label="Bedrooms" value={String(listing.bedrooms)} />
                <Stat icon={Bath} label="Bathrooms" value={String(listing.bathrooms)} />
              </>
            ) : null}
            <Stat
              icon={Ruler}
              label="Square Feet"
              value={
                listing.category === "residential"
                  ? listing?.livingArea?.value
                    ? String(listing.livingArea.value)
                    : `${listing?.livingArea?.minimum ?? ""}-${listing?.livingArea?.maximum ?? ""}`.trim()
                  : `${String(listing?.sqft ?? "")}`.trim()
              }
            />

            {listing.parking?.total !== undefined && (
              <Stat icon={Car} label="Parking" value={String(listing.parking?.total ?? "")} />
            )}
            {listing.yearBuilt ? (
              <Stat icon={Calendar} label="Year Built" value={String(listing.yearBuilt)} />
            ) : null}
          </div>

          <div>
            <SectionHeading title="About This Property" />
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {listing.description}
            </p>
          </div>

          <div>
            <SectionHeading eyebrow="Property facts" title="Listing overview" />
            <dl className="mt-4 overflow-hidden rounded-sm border border-border">
              {[
                ["Property type", listing.propertyType],
                ["MLS® number", listing.mlsNumber],
                ["Address", `${listing.location.address}, ${listing.location.city}, ${listing.location.province}`],
                ["Postal code", listing.location?.postalCode],
                ["Neighbourhood", listing.location?.neighborhood],
                ["Living area", `${listing.category === "residential"
                  ? listing?.livingArea?.value
                    ? String(listing.livingArea.value)
                    : `${listing?.livingArea?.minimum ?? ""}-${listing?.livingArea?.maximum ?? ""} ${listing?.livingArea?.units ?? ""}`.trim()
                  : `${String(listing?.sqft ?? "")} sqft`.trim()
                  }`],
                ...(listing.category === "residential" ? [["Bedrooms", String(listing.bedrooms)], ["Bathrooms", String(listing.bathrooms)]] : []),
                ["Parking", String(listing?.parking?.total ?? "")],
                ...(listing.yearBuilt ? [["Year built", String(listing.yearBuilt)]] : []),
              ].map(([label, value], index) => (
                <div key={label} className={`grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[minmax(10rem,0.8fr)_1.5fr] sm:gap-4 ${index % 2 === 0 ? "bg-muted/30" : ""}`}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {(listing.taxes || listing.condoFee || listing.lot?.sizeArea || listing.price) && (
            <div>
              <SectionHeading eyebrow="Costs and ownership" title="Financial details" />
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {listing.taxes ? <DetailCard icon={DollarSign} label="Annual taxes" value={formatPrice(listing?.taxes?.annualAmount ?? 0)} /> : null}
                {listing.condoFee ? <DetailCard icon={DollarSign} label="Condo fee" value={`${formatPrice(listing.condoFee)}/mo`} /> : null}
                {listing.lot?.sizeArea ? <DetailCard icon={Ruler} label="Lot size" value={String(listing.lot.sizeArea)} /> : null}
                {/* {listing.sqft ? <DetailCard icon={Ruler} label="Price per square foot" value={`${formatPrice(Math.round(listing.price / listing.sqft))} / sq. ft.`} /> : null} */}
              </div>
            </div>
          )}

          <div>
            <SectionHeading eyebrow="At a glance" title="Features and amenities" />
            <div className="mt-4 flex flex-col gap-8">
              {listing.features.map((group) => (
                <div key={group.group}>
                  <h3 className="font-serif text-xl">{group.group}</h3>
                  <Separator className="my-3" />
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Home className="size-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Explore the area" title="Location and access" />
            <div className="mt-4 rounded-sm border border-border p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
                <div className="flex flex-col gap-1 text-sm">
                  <p className="font-medium">{listing.location?.neighborhood}</p>
                  <p className="text-muted-foreground">{listing.location?.city}, {listing.location?.province} {" "}{listing.location?.postalCode}</p>
                </div>
              </div>
              {listing.latitude && listing.longitude ? (
                <Button variant="outline" size="sm" className="mt-5" render={<a href={`https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`} target="_blank" rel="noreferrer" />} nativeButton={false}>
                  <ExternalLink data-icon="inline-start" /> Open in Maps
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-sm border border-border bg-card p-6">
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
                <Image src={agent.portraitAlt || "/placeholder.svg"} alt={agent.name} fill className="object-cover object-top" />
              </div>
              <div>
                <p className="font-serif text-lg">{agent.name}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{agent.title}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 hover:text-accent">
                <Phone className="size-4 text-accent" />
                {agent.phone}
              </a>
              <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-accent">
                <Mail className="size-4 text-accent" />
                {agent.email}
              </a>
            </div>
            <Button
              className="mt-4 w-full"
              size="lg"
              render={<a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`} />}
              nativeButton={false}
            >
              Call Makdas
            </Button>
          </div>
          <PropertyInquiryForm listingId={listing.id} />
        </div>
      </div>

      {listingsData?.listings && (
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
          <SectionHeading eyebrow="Similar Properties" title="You may also like" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listingsData?.listings?.map((listing: Listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function DetailCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-sm border border-border p-4">
      <Icon className="size-5 shrink-0 text-accent" />
      <div className="flex flex-col gap-1">
        <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
        <dd className="font-serif text-lg">{value}</dd>
      </div>
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <Icon className="size-5 text-accent" />
      <span className="font-serif text-xl">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
