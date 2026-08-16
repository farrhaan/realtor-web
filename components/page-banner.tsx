import Image from "next/image"

interface PageBannerProps {
  eyebrow: string
  title: string
  description?: string
  image: string
}

export function PageBanner({ eyebrow, title, description, image }: PageBannerProps) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-primary">
      {image && (
        <Image src={image || "/placeholder.svg"} alt="" fill priority className="object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 pb-16 pt-32 md:px-10">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{eyebrow}</span>
        <h1 className="text-shadow-sm max-w-2xl text-balance font-serif text-4xl leading-[1.1] text-white md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-xl text-pretty text-base leading-relaxed text-white/80">{description}</p>
        ) : null}
      </div>
    </section>
  )
}
