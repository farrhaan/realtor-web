import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { serviceBlocks } from "@/data/services"

export function ServiceBlocks() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {serviceBlocks.map((block) => (
        <Link
          key={block.key}
          href={block.href}
          className="group relative flex aspect-square items-end overflow-hidden md:aspect-auto md:min-h-[560px]"
        >
          <Image
            src={block.image || "/placeholder.svg"}
            alt={block.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="relative z-10 flex w-full items-end justify-between gap-4 p-10">
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-3xl text-white md:text-4xl">{block.title}</h3>
              <p className="max-w-xs text-pretty text-sm text-white/75">{block.description}</p>
            </div>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  )
}
