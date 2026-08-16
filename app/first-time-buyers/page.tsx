import type { Metadata } from "next"
import Image from "next/image"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { firstTimeBuyerFAQs } from "@/data/faqs"

export const metadata: Metadata = {
  title: "First-Time Buyers | Makdas Realty",
  description:
    "A step-by-step guide for first-time home buyers in the Greater Toronto Area, from pre-approval to closing day.",
}

const steps = [
  {
    title: "Get Pre-Approved",
    description: "Speak with a mortgage professional to confirm your budget and strengthen your offers.",
  },
  {
    title: "Define Your Priorities",
    description: "Makdas helps you clarify must-haves versus nice-to-haves across neighbourhoods and property types.",
  },
  {
    title: "Tour & Shortlist Homes",
    description: "We schedule private viewings and walk through the pros and cons of each property together.",
  },
  {
    title: "Make a Strategic Offer",
    description: "Makdas structures your offer to be competitive while protecting your interests with the right conditions.",
  },
  {
    title: "Inspection & Closing",
    description: "We coordinate inspections, financing conditions, and your lawyer through to closing day.",
  },
  {
    title: "Move In",
    description: "Makdas remains a resource long after closing — for contractors, neighbourhood tips, and more.",
  },
]

export default function FirstTimeBuyersPage() {
  return (
    <>
      <PageBanner
        eyebrow="First-Time Buyers"
        title="Your first home, guided from start to finish"
        description="Buying your first home can feel overwhelming. Makdas breaks the process into clear, manageable steps — so you always know what's next."
        image="/images/first-time-buyers.png"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The Process"
          title="Six steps to your first closing day"
          description="Every first-time buyer's journey looks a little different, but these are the milestones Makdas walks you through along the way."
        />
        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3 border-t border-border pt-6">
              <span className="font-serif text-2xl text-accent">{String(index + 1).padStart(2, "0")}</span>
              <p className="font-medium text-foreground">{step.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm lg:order-2">
            <Image
              src="/images/first-time-buyers.png"
              alt="A young couple reviewing paperwork with their real estate agent"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:order-1">
            <SectionHeading
              eyebrow="Common Questions"
              title="What first-time buyers ask most"
              description="Straightforward answers to the questions Makdas hears most often from buyers purchasing their first home."
            />
            <Accordion className="mt-8">
              {firstTimeBuyerFAQs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ready to Start Looking"
        title="Let's find your first home together"
        description="Makdas will help you get pre-approved, define your priorities, and start touring homes that fit your budget and lifestyle."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="Try the Tax Calculator"
        secondaryHref="/tax-calculator"
      />
    </>
  )
}
