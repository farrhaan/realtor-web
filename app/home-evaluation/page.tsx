import type { Metadata } from "next"
import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { StatsBar } from "@/components/sections/stats-bar"
import { CtaBanner } from "@/components/sections/cta-banner"
import { HomeEvaluationForm } from "@/components/home-evaluation-form"

export const metadata: Metadata = {
  title: "Free Home Evaluation | Makdas Realty",
  description:
    "Get a complimentary, no-obligation home evaluation from Makdas. Understand your property's current market value before you list.",
}

const evaluationFactors = [
  {
    title: "Recent Comparable Sales",
    description: "Makdas analyzes closed sales of similar homes in your neighbourhood from the past 90 days.",
  },
  {
    title: "Active Market Competition",
    description: "We review what's currently listed nearby to understand how your home will compete.",
  },
  {
    title: "Property Condition & Upgrades",
    description: "Renovations, finishes, and mechanical updates are factored into your home's positioning.",
  },
  {
    title: "Local Market Trends",
    description: "Absorption rates, days on market, and seasonal demand shifts inform pricing strategy.",
  },
]

export default function HomeEvaluationPage() {
  return (
    <>
      <PageBanner
        eyebrow="Free Home Evaluation"
        title="What is your home really worth today?"
        description="Get a complimentary, data-driven evaluation of your property's current market value — no obligation, no pressure."
        image="/images/home-evaluation.png"
      />

      <StatsBar />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="How It Works"
              title="A precise valuation, built on real data"
              description="Makdas combines recent sales data, local market trends, and an in-depth understanding of your neighbourhood to deliver an accurate valuation — not a guess."
            />
            <ul className="mt-8 flex flex-col gap-6">
              {evaluationFactors.map((factor) => (
                <li key={factor.title} className="flex gap-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">{factor.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{factor.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/residential-block.png"
                alt="A tree-lined residential street of homes in the Greater Toronto Area"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <HomeEvaluationForm />
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Thinking of Selling"
        title="Pair your evaluation with a full selling strategy"
        description="Once you know your home's value, Makdas can walk you through pricing, staging, and marketing to maximize your sale."
        primaryLabel="Explore Selling Services"
        primaryHref="/sell/residential"
        secondaryLabel="Contact Makdas"
        secondaryHref="/contact"
      />
    </>
  )
}
