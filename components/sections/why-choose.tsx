import { SectionHeading } from "@/components/section-heading"
import { whyChooseMe } from "@/data/services"

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <SectionHeading
        eyebrow="Why Work With Makdas"
        title="Precision, discretion, and results"
        align="center"
        className="mx-auto max-w-2xl"
      />
      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
        {whyChooseMe.map((item, index) => (
          <div key={item.title} className="flex flex-col gap-3 border-t border-border pt-6">
            <span className="font-serif text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-2xl">{item.title}</h3>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
