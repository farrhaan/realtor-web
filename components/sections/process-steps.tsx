import { SectionHeading } from "@/components/section-heading"

interface ProcessStep {
  title: string
  description: string
}

interface ProcessStepsProps {
  eyebrow: string
  title: string
  description?: string
  steps: ProcessStep[]
}

export function ProcessSteps({ eyebrow, title, description, steps }: ProcessStepsProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 border-t border-border pt-6">
            <span className="font-serif text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-2xl">{step.title}</h3>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
