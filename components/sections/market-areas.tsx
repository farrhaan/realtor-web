import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { marketAreas } from "@/data/market-areas"

export function MarketAreasSection() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Where We Work"
          title="Deep expertise across the GTA"
          description="From established city neighbourhoods to fast-growing suburban markets, explore the areas Makdas knows best."
        />
      </div>
      <div className="mt-12 flex gap-4 overflow-x-auto px-6 pb-4 md:px-10 [scrollbar-width:none]">
        {marketAreas.map((area) => (
          <Link
            key={area.slug}
            href={`/markets/${area.slug}`}
            className="group relative flex h-96 w-72 shrink-0 items-end overflow-hidden rounded-sm"
          >
            <Image
              src={area.image || "/placeholder.svg"}
              alt={area.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="288px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="relative z-10 flex flex-col gap-1 p-6">
              <h3 className="font-serif text-2xl text-white">{area.name}</h3>
              <p className="text-pretty text-xs leading-relaxed text-white/75">{area.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
