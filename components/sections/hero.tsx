import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-primary">
      {/* <Image
        src="/images/hero-fallback.png"
        alt="Toronto skyline at golden hour"
        fill
        priority
        className="object-cover"
      /> */}
      <video
        src="https://videos.pexels.com/video-files/11919680/11919680-uhd_2560_1440_30fps.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-20 pt-40 md:px-10 md:pb-28">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
          Toronto &amp; The GTA
        </span>
        <h1 className="text-shadow-sm max-w-3xl text-balance font-serif text-5xl text-white md:text-7xl">
          Real estate, handled with precision and care
        </h1>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-white/80 md:text-lg">
          Makdas Chaudhry guides discerning buyers and sellers through Toronto&apos;s most sought-after
          neighbourhoods — from Forest Hill estates to waterfront towers.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button size="lg" className="bg-accent/70 hover:bg-accent" render={<Link href="/listings" />} nativeButton={false}>
            View Listings
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:bg-white hover:text-primary"
            render={<Link href="/home-evaluation" />}
            nativeButton={false}
          >
            Get a Free Home Evaluation
          </Button>
        </div>
      </div>
    </section>
  )
}
