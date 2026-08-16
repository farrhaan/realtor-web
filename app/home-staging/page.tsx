import type { Metadata } from "next"
import Image from "next/image"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/sections/cta-banner"
import { TestimonialsPreview } from "@/components/sections/testimonials-preview"

export const metadata: Metadata = {
  title: "Home Staging | Makdas Realty",
  description:
    "Professional home staging guidance from Makdas, designed to help your property sell faster and for more money.",
}

const stagingTips = [
  {
    title: "Declutter & Depersonalize",
    description: "Clear countertops, closets, and personal photos so buyers can picture themselves living there.",
  },
  {
    title: "Maximize Natural Light",
    description: "Open curtains, clean windows, and reposition furniture to let every room feel bright and open.",
  },
  {
    title: "Neutral, Cohesive Palette",
    description: "Soft, neutral tones throughout the home create a calming backdrop that appeals to the widest pool of buyers.",
  },
  {
    title: "Define Every Room's Purpose",
    description: "Ambiguous or awkward spaces are staged with clear function — a home office, a reading nook, a guest room.",
  },
  {
    title: "Curb Appeal First",
    description: "First impressions start at the front door — landscaping, lighting, and entryway styling are addressed early.",
  },
  {
    title: "Professional Photography Ready",
    description: "Every room is styled with photography in mind, since most buyers see your home online before in person.",
  },
]

export default function HomeStagingPage() {
  return (
    <>
      <PageBanner
        eyebrow="Home Staging"
        title="Staged homes sell faster, and for more"
        description="Makdas partners with professional stagers to present your property at its absolute best — helping it stand out and sell above asking."
        image="/images/staging-after.png"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Before & After"
          title="See the difference staging makes"
          description="A well-staged home helps buyers visualize its full potential — often leading to faster offers and stronger prices."
          align="center"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/staging-before.png"
                alt="A living room before professional staging, with minimal furniture and personal items"
                fill
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Before
            </figcaption>
          </figure>
          <figure className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/staging-after.png"
                alt="The same living room after professional staging, styled with furniture, decor, and warm lighting"
                fill
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-accent">
              After
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Staging Guide"
            title="Six ways staging helps your home sell"
            description="Whether you hire a professional stager or prepare your home yourself, these principles consistently help homes sell faster."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stagingTips.map((tip, index) => (
              <div key={tip.title} className="flex flex-col gap-3 border-t border-border pt-6">
                <span className="font-serif text-2xl text-accent">{String(index + 1).padStart(2, "0")}</span>
                <p className="font-medium text-foreground">{tip.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsPreview />

      <CtaBanner
        eyebrow="Ready to List"
        title="Let's prepare your home to sell"
        description="Makdas will walk your property, recommend a staging plan, and coordinate professional stagers on your behalf."
        primaryLabel="Request a Staging Consultation"
        primaryHref="/contact"
        secondaryLabel="Get a Home Evaluation"
        secondaryHref="/home-evaluation"
      />
    </>
  )
}
