const stats = [
  { value: "$480M+", label: "In career sales volume" },
  { value: "17", label: "Years serving the GTA" },
  { value: "260+", label: "Families relocated" },
  { value: "4.9/5", label: "Average client rating" },
]

export function StatsBar() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-10">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1">
            <span className="font-serif text-3xl text-foreground md:text-4xl">{stat.value}</span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
