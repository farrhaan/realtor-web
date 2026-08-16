import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { writtenTestimonials } from "@/data/testimonials"

export function TestimonialsPreview() {
  const items = writtenTestimonials.slice(0, 3)

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted by buyers and sellers across the GTA"
        />
        <Button variant="outline" size="lg" className="shrink-0" render={<Link href="/testimonials" />} nativeButton={false}>
          Read All Stories
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((testimonial) => (
          <figure key={testimonial.id} className="flex flex-col gap-5 rounded-sm border border-border bg-card p-8">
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
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
