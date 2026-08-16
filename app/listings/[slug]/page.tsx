import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { BedDouble, Bath, Ruler, Car, Calendar, Phone, Mail } from "lucide-react"
import { ListingGallery } from "@/components/listing-gallery"
import { PropertyInquiryForm } from "@/components/property-inquiry-form"
import { PropertyCard } from "@/components/property-card"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { listings } from "@/data/listings"
import { agent } from "@/data/agent"
import { getListingBySlug, getRelatedListings, listingSlug, listingTitle } from "@/lib/listings"
import { formatPrice } from "@/lib/format"
import { ProductGallery } from "@/components/ui/product-gallery"

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listingSlug(listing) }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) return {}
  return {
    title: listingTitle(listing),
    description: listing.description,
  }
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) notFound()

  const related = getRelatedListings(listing)

  return (
    <div className="pt-24">
      {/* <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ListingGallery images={listing.images} title={listingTitle(listing)} />
      </div> */}

      <div className="mx-auto max-w-7xl px-6 md:px-10">

        <ProductGallery images={listing.images} alt={listingTitle(listing)} />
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
              {listing.address}, {listing.neighborhood}, {listing.city}, {listing.province}
            </p>
            <p className="mt-4 font-serif text-3xl text-accent">
              {formatPrice(listing.price, listing.transactionType)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
            {listing.category === "residential" ? (
              <>
                <Stat icon={BedDouble} label="Bedrooms" value={String(listing.bedrooms)} />
                <Stat icon={Bath} label="Bathrooms" value={String(listing.bathrooms)} />
              </>
            ) : null}
            <Stat icon={Ruler} label="Square Feet" value={listing.sqft.toLocaleString()} />
            <Stat icon={Car} label="Parking" value={String(listing.parking)} />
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

          <div className="flex flex-col gap-8">
            {listing.features.map((group) => (
              <div key={group.group}>
                <h3 className="font-serif text-xl">{group.group}</h3>
                <Separator className="my-3" />
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {(listing.taxes || listing.condoFee || listing.lotSize) && (
            <div>
              <SectionHeading title="Additional Details" />
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {listing.taxes ? (
                  <div className="flex flex-col gap-1 rounded-sm border border-border p-4">
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">Annual Taxes</dt>
                    <dd className="font-serif text-lg">{formatPrice(listing.taxes)}</dd>
                  </div>
                ) : null}
                {listing.condoFee ? (
                  <div className="flex flex-col gap-1 rounded-sm border border-border p-4">
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">Condo Fee</dt>
                    <dd className="font-serif text-lg">{formatPrice(listing.condoFee)}/mo</dd>
                  </div>
                ) : null}
                {listing.lotSize ? (
                  <div className="flex flex-col gap-1 rounded-sm border border-border p-4">
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">Lot Size</dt>
                    <dd className="font-serif text-lg">{listing.lotSize}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          )}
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

      {related.length > 0 && (
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
          <SectionHeading eyebrow="Similar Properties" title="You may also like" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>
        </div>
      )}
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
