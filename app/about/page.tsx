import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, MapPin } from "lucide-react"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Button } from "@/components/ui/button"
import { agent } from "@/data/agent"
import { marketAreas } from "@/data/market-areas"

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${agent.name}, ${agent.title}, and her boutique approach to Toronto and GTA real estate.`,
}

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About"
        title={agent.name}
        description={agent.shortBio}
        image={""}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="relative aspect-[3/5] overflow-hidden rounded-sm bg-secondary">
            <Image
              src={agent.portraitAlt || "/placeholder.svg"}
              alt={`Portrait of ${agent.name}`}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {agent.designation}
            </span>
            <h2 className="text-balance font-serif text-4xl leading-[1.1] md:text-5xl">Her Story</h2>
            {agent.bio.map((paragraph, index) => (
              <p key={index} className="text-pretty text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <div className="mt-4 flex flex-wrap gap-3">
              <Button size="lg" render={<Link href="/contact" />} nativeButton={false}>
                Get in Touch
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/home-evaluation" />}
                nativeButton={false}
              >
                Get a Free Home Evaluation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-10">
          {agent.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-serif text-3xl text-foreground md:text-4xl">{stat.value}</span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Recognition"
              title="Awards & accolades"
              description="A track record recognized by clients and industry peers alike."
            />
            <ul className="mt-10 flex flex-col gap-6">
              {agent.awards.map((award) => (
                <li key={award.title} className="flex gap-4 border-t border-border pt-6">
                  <Award className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-serif text-lg leading-snug">{award.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {award.issuer} &middot; {award.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              eyebrow="Credentials"
              title="Professional memberships"
              description="Held to the highest standards of professional real estate practice."
            />
            <ul className="mt-10 flex flex-col gap-4">
              {agent.memberships.map((membership) => (
                <li
                  key={membership}
                  className="flex items-center gap-3 border-t border-border pt-4 text-base text-foreground"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                  {membership}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-sm border border-border bg-card p-6">
              <p className="flex items-center gap-2 font-serif text-lg">
                <MapPin className="size-4 text-accent" />
                {agent.office.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {agent.office.address}
                <br />
                {agent.office.city}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHeading
          eyebrow="Where She Works"
          title="Areas served across the GTA"
          description="Deep, neighborhood-level knowledge across Toronto's most sought-after communities."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {marketAreas.map((area) => (
            <div key={area.slug} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={area.image || "/placeholder.svg"}
                  alt={area.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl">{area.name}</h3>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Makdas"
        title="Ready to make your next move?"
        description="Whether you're buying, selling, or leasing, Makdas brings the same precision and care to every transaction."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="View Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
