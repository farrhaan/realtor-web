import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CtaBannerProps {
  eyebrow: string
  title: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section className="bg-primary">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-24 text-center md:px-10">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</span>
        <h2 className="text-balance font-serif text-4xl leading-[1.1] text-primary-foreground md:text-5xl">
          {title}
        </h2>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70">{description}</p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            size="lg"
            variant="secondary"
            render={<Link href={primaryHref} />}
            nativeButton={false}
          >
            {primaryLabel}
            <ArrowRight data-icon="inline-end" />
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              render={<Link href={secondaryHref} />}
              nativeButton={false}
            >
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
