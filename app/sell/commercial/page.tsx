import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageBanner } from "@/components/page-banner"
import { ProcessSteps } from "@/components/sections/process-steps"
import { SectionHeading } from "@/components/section-heading"
import { SellerLeadForm } from "@/components/seller-lead-form"
import { TestimonialsPreview } from "@/components/sections/testimonials-preview"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Sell Commercial",
  description: "Sell your commercial or investment property in Toronto with a strategic, data-driven approach from Makdas Chaudhry.",
}

const steps = [
  {
    title: "Valuation",
    description: "A detailed financial analysis and market comparables to establish a defensible asking price.",
  },
  {
    title: "Prepare",
    description: "Financial packages, rent rolls, and property documentation assembled for serious buyer scrutiny.",
  },
  {
    title: "Market",
    description: "Confidential outreach to qualified investors, brokers, and institutional buyer networks.",
  },
  {
    title: "Negotiate & Close",
    description: "Disciplined negotiation through due diligence to a clean, on-schedule closing.",
  },
]

const marketingHighlights = [
  {
    title: "Confidential Investor Outreach",
    description: "Discreet outreach to a vetted network of investors, brokers, and institutional buyers.",
  },
  {
    title: "Financial Packaging",
    description: "Professionally prepared offering memorandums, rent rolls, and pro forma financials.",
  },
  {
    title: "Broker Network Syndication",
    description: "Exposure across commercial listing networks and cooperating brokerage relationships.",
  },
  {
    title: "Underwriting Support",
    description: "Clear, data-backed answers to the questions serious commercial buyers ask first.",
  },
]

export default function SellCommercialPage() {
  return (
    <>
      <PageBanner
        eyebrow="Sell · Commercial"
        title="Sell your commercial property with confidence"
        description="A data-driven, confidential approach to selling office, retail, industrial, and investment properties."
        image="/images/property-10.png"
      />
      <ProcessSteps
        eyebrow="How Selling Works"
        title="A defensible process from valuation to close"
        description="Commercial dispositions require precision. Here's the process Makdas follows on every sale."
        steps={steps}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Marketing That Works"
            title="Positioned for the right buyer"
            description="Every disposition gets a tailored strategy built around the asset class and its ideal buyer profile."
          />
          <Button variant="outline" size="lg" className="shrink-0" render={<Link href="/contact" />} nativeButton={false}>
            Discuss Your Property
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
          {marketingHighlights.map((item, index) => (
            <div key={item.title} className="flex flex-col gap-3 border-t border-border pt-6">
              <span className="font-serif text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      <TestimonialsPreview />
      <section className="bg-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 md:px-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Get Started</span>
            <h2 className="text-balance font-serif text-4xl leading-[1.1] text-primary-foreground md:text-5xl">
              Curious what your property is worth?
            </h2>
            <p className="max-w-md text-pretty text-base leading-relaxed text-primary-foreground/70">
              Request a confidential consultation and Makdas will follow up with a tailored disposition strategy.
            </p>
          </div>
          <SellerLeadForm category="commercial" />
        </div>
      </section>
    </>
  )
}
