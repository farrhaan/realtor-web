import { SectionHeading } from "../section-heading"

const stats = [
  { value: "Properties", label: "Residential + Commercial" },
  { value: "GTA Market Knowledge", label: "" },
  { value: "Strategic Negotiations", label: "" },
  { value: "Personal Representation", label: "" },
]

export function StatsBar() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-2 md:px-10">
        <SectionHeading
          eyebrow=""
          title="Makdas Chaudhry | REALTOR®"
          description="Residential • Commercial • Investment"
        />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-10">
        {stats.map((stat, key) => (
          <div key={key} className="flex flex-col gap-1">
            <span className="font-serif text-3xl text-foreground md:text-4xl">{stat.value}</span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
