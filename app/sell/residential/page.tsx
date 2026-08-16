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
  title: "Sell Residential",
  description: "Sell your home in Toronto or the GTA with a strategic, full-service approach from Makdas Chaudhry.",
}

const steps = [
  {
    title: "Consultation",
    description: "An in-home walkthrough and honest conversation about pricing, timing, and your goals.",
  },
  {
    title: "Prepare",
    description: "Staging guidance, professional photography, and small fixes that make a measurable difference.",
  },
  {
    title: "Market",
    description: "A tailored marketing plan that puts your home in front of qualified buyers, not just more buyers.",
  },
  {
    title: "Negotiate & Close",
    description: "Calm, disciplined offer negotiation and coordination through to a smooth closing day.",
  },
]

const marketingHighlights = [
  {
    title: "Professional Photography & Video",
    description: "Every listing is shot by a professional photographer, with cinematic video for standout properties.",
  },
  {
    title: "Targeted Digital Campaigns",
    description: "Paid social and search campaigns built to reach qualified buyers actively searching your area.",
  },
  {
    title: "MLS & Global Syndication",
    description: "Full exposure across MLS and international luxury real estate networks.",
  },
  {
    title: "Print & Direct Outreach",
    description: "Curated mailers and print features for properties suited to a more traditional buyer audience.",
  },
]

export default function SellResidentialPage() {
  return (
    <>
      <PageBanner
        eyebrow="Sell · Residential"
        title="Sell your home for what it's worth"
        description="A strategic, full-service approach to selling your home — from staging and marketing to negotiation and closing."
        image="/images/property-09.png"
      />
      <ProcessSteps
        eyebrow="How Selling Works"
        title="A clear plan from listing to closing"
        description="Selling a home is personal. Here's the process Makdas follows to get you the best outcome."
        steps={steps}
      />
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Marketing That Works"
            title="Your home, positioned to sell"
            description="Every listing gets a tailored marketing plan built around the property and its ideal buyer."
          />
          <Button variant="outline" size="lg" className="shrink-0" render={<Link href="/home-evaluation" />} nativeButton={false}>
            Get a Free Home Evaluation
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
              Curious what your home is worth?
            </h2>
            <p className="max-w-md text-pretty text-base leading-relaxed text-primary-foreground/70">
              Request a confidential consultation and Makdas will follow up with a tailored selling strategy for
              your property.
            </p>
          </div>
          <SellerLeadForm category="residential" />
        </div>
      </section>
    </>
  )
}
