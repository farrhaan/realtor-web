import type { Metadata } from "next"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/sections/cta-banner"
import { TaxCalculator } from "@/components/tax-calculator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { firstTimeBuyerFAQs } from "@/data/faqs"

export const metadata: Metadata = {
  title: "Land Transfer Tax Calculator | Makdas Realty",
  description:
    "Estimate your Ontario and Toronto land transfer tax with Makdas's free calculator, including first-time buyer rebates.",
}

export default function TaxCalculatorPage() {
  return (
    <>
      <PageBanner
        eyebrow="Tax Calculator"
        title="Estimate your land transfer tax"
        description="Ontario and Toronto both charge land transfer tax on residential purchases. Use this calculator to estimate your closing costs — including first-time buyer rebates."
        image="/images/tax-calculator.png"
      />

      <section className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <TaxCalculator />
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Understanding Land Transfer Tax"
            title="Frequently asked questions"
            description="A few things to keep in mind as you budget for closing costs."
            align="center"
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
      </section>

      <CtaBanner
        eyebrow="Have Questions"
        title="Talk to Makdas about your closing costs"
        description="Every transaction is different. Makdas and her network of trusted professionals can walk you through your complete closing cost picture."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="First-Time Buyer Guide"
        secondaryHref="/first-time-buyers"
      />
    </>
  )
}
