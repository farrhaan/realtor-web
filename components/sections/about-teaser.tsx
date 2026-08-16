import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { agent } from "@/data/agent"

export function AboutTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[3/5] w-[80%] max-w-lg overflow-hidden rounded-sm lg:justify-self-center">
          <Image
            src="/images/agent-portrait.jpg"
            alt={agent.name}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
        </div>
        <div className="flex flex-col gap-6">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Meet Your Realtor</span>
          <h2 className="text-balance font-serif text-4xl leading-[1.1] md:text-5xl">{agent.name}</h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">{agent.shortBio}</p>
          <ul className="flex flex-col gap-3 text-sm text-foreground">
            {agent.memberships.map((membership) => (
              <li key={membership} className="flex items-center gap-3">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                {membership}
              </li>
            ))}
          </ul>
          <Button size="lg" className="mt-2 w-fit" render={<Link href="/about" />} nativeButton={false}>
            More About Makdas
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
