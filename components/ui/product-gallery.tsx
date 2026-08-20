"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react"

type ProductGalleryProps = {
    images: string[]
    alt?: string
}

export function ProductGallery({
    images,
    alt = "Product image",
}: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0)

    const desktopGalleryRef = useRef<HTMLDivElement>(null)
    const imageRefs = useRef<(HTMLDivElement | null)[]>([])
    const thumbnailContainerRef = useRef<HTMLDivElement>(null)

    /*
     * Desktop:
     * Detect which image is closest to the center
     * of the internal gallery scroll container.
     */
    useEffect(() => {
        const container = desktopGalleryRef.current

        if (!container) return

        const elements = imageRefs.current.filter(
            Boolean
        ) as HTMLDivElement[]

        if (!elements.length) return

        const handleScroll = () => {
            const containerRect = container.getBoundingClientRect()
            const containerCenter =
                containerRect.top + containerRect.height / 2

            let closestIndex = 0
            let closestDistance = Infinity

            elements.forEach((element, index) => {
                const rect = element.getBoundingClientRect()
                const elementCenter =
                    rect.top + rect.height / 2

                const distance = Math.abs(
                    elementCenter - containerCenter
                )

                if (distance < closestDistance) {
                    closestDistance = distance
                    closestIndex = index
                }
            })

            setActiveIndex(closestIndex)
        }

        handleScroll()

        container.addEventListener("scroll", handleScroll, {
            passive: true,
        })

        return () => {
            container.removeEventListener("scroll", handleScroll)
        }
    }, [images])

    /*
     * Keep active thumbnail visible.
     */
    useEffect(() => {
        const thumbnail =
            thumbnailContainerRef.current?.children[
            activeIndex
            ] as HTMLElement | undefined

        thumbnail?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        })
    }, [activeIndex])

    /*
     * Desktop thumbnail click.
     */
    const scrollToImage = (index: number) => {
        imageRefs.current[index]?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        })
    }

    /*
     * Mobile carousel.
     */
    const previous = () => {
        setActiveIndex((current) =>
            current === 0 ? images.length - 1 : current - 1
        )
    }

    const next = () => {
        setActiveIndex((current) =>
            current === images.length - 1 ? 0 : current + 1
        )
    }

    if (!images.length) {
        return null
    }

    return (
        <div className="w-full">

            {/* ================================================== */}
            {/* MOBILE */}
            {/* ================================================== */}

            <div className="relative block md:hidden">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                    <Image
                        src={images[activeIndex]}
                        alt={`${alt} ${activeIndex + 1}`}
                        fill
                        priority
                        sizes="100vw"
                        className="object-contain"
                    />
                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={previous}
                                aria-label="Previous image"
                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow">
                                <ChevronLeft className="size-5" />
                            </button>

                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next image"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow">
                                <ChevronRight className="size-5" />
                            </button>
                        </>
                    )}

                    {images.length > 1 && (
                        <div
                            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
                            {activeIndex + 1} / {images.length}
                        </div>
                    )}
                </div>

                {/* Mobile thumbnails */}
                {images.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                        {images.map((image, index) => (
                            <button
                                key={`${image}-${index}`}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 ${activeIndex === index ? "border-foreground" : "border-transparent opacity-60"}`}>
                                <Image
                                    src={image}
                                    alt={`${alt} ${index + 1}`}
                                    fill
                                    sizes="64px"
                                    className="object-cover"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* ================================================== */}
            {/* DESKTOP */}
            {/* ================================================== */}

            <div
                className="hidden md:grid md:h-[80vh] md:grid-cols-[80px_minmax(0,1fr)] md:gap-6">
                {/* Thumbnails */}
                <div
                    ref={thumbnailContainerRef}
                    className=" flex max-h-[80vh] flex-col gap-3 overflow-y-auto pr-1 scrollbar-none">
                    {images.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => scrollToImage(index)}
                            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${activeIndex === index ? "border-foreground opacity-100" : "border-transparent opacity-50 hover:opacity-100"}`}>
                            <Image
                                src={image}
                                alt={`${alt} ${index + 1}`}
                                fill
                                sizes="80px"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>

                {/* Main scroll container */}
                <div
                    ref={desktopGalleryRef}
                    className="h-[80vh] overflow-y-auto  scroll-smooth  rounded-xl scrollbar-none"
                >
                    {images.map((image, index) => (
                        <div
                            key={`${image}-${index}`}
                            ref={(element) => {
                                imageRefs.current[index] = element
                            }}
                            className="relative aspect-[1.5] border border-primary w-full shrink-0 overflow-hidden rounded-xl bg-muted">
                            <Image
                                src={image}
                                alt={`${alt} ${index + 1}`}
                                fill
                                priority={index === 0}
                                sizes="(max-width: 1024px) 100vw, 70vw"
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}