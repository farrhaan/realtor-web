import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play, Star } from "lucide-react"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Button } from "@/components/ui/button"
import { videoTestimonials, writtenTestimonials } from "@/data/testimonials"

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read and watch stories from buyers, sellers, and investors who worked with Makdas Chaudhry.",
}

export default function TestimonialsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Testimonials"
        title="Trusted by buyers and sellers across the GTA"
        description="Real stories from clients who worked with Makdas to buy, sell, and lease across Toronto and the GTA."
        image="/images/property-06.png"
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHeading eyebrow="Client Stories" title="Video testimonials" align="left" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {videoTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="flex flex-col gap-5">
              <div className="group relative aspect-video overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={testimonial.videoThumbnail || "/placeholder.svg"}
                  alt={`${testimonial.clientName} testimonial`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/90 text-foreground transition-transform group-hover:scale-110">
                    <Play className="size-6 fill-current" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-pretty text-base leading-relaxed text-foreground">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{testimonial.clientName}</span> &middot;{" "}
                  {testimonial.propertyType}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <SectionHeading eyebrow="Written Reviews" title="What clients are saying" align="left" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {writtenTestimonials.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="flex flex-col gap-5 rounded-sm border border-border bg-card p-8"
              >
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-pretty text-base leading-relaxed text-foreground">
                  &ldquo;{testimonial.review}&rdquo;
                </blockquote>
                <figcaption className="mt-auto text-sm">
                  <span className="font-medium text-foreground">{testimonial.clientName}</span>
                  <span className="block text-muted-foreground">{testimonial.propertyType}</span>
                  <span className="block text-xs text-muted-foreground/70">{testimonial.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:px-10">
        <SectionHeading
          eyebrow="Share Your Story"
          title="Worked with Makdas recently?"
          description="Makdas would love to hear about your experience buying, selling, or leasing with her."
          align="center"
        />
        <Button size="lg" className="mt-8" render={<Link href="/contact" />} nativeButton={false}>
          Leave a Testimonial
          <ArrowRight data-icon="inline-end" />
        </Button>
      </section>

      <CtaBanner
        eyebrow="Get Started"
        title="Become our next success story"
        description="Join the buyers, sellers, and investors who trusted Makdas with one of the biggest decisions of their lives."
        primaryLabel="Contact Makdas"
        primaryHref="/contact"
        secondaryLabel="View Listings"
        secondaryHref="/listings"
      />
    </>
  )
}
