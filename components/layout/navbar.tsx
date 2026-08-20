"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { navGroups } from "./nav-links"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [pathname, setPathname] = useState<string | null>(null)

  useEffect(() => {
    const path = window?.location?.pathname
    setPathname(path)
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const solid = scrolled || pathname?.includes("/listings/")

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 lg:px-12">
        <Link
          href="/"
          className={cn(
            "font-serif font-bold text-xl tracking-tight transition-colors",
            solid ? "text-accent" : "text-accent",
          )}
        >
          Makdas Chaudhry
          {/* <span className={cn("ml-2 text-[0.65rem] font-sans font-medium uppercase tracking-[0.2em]", solid ? "text-muted-foreground" : "text-white/70")}>
            REALTOR&reg;
          </span> */}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => {
            if (group.children) {
              const isOpen = openGroup === group.label
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenGroup(group.label)}
                  onMouseLeave={() => setOpenGroup(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : group.label)}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                      solid ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10",
                    )}
                  >
                    {group.label}
                    <ChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} />
                  </button>
                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full min-w-[200px] rounded-xl border border-border bg-popover p-2 shadow-lg"
                    >
                      {group.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          role="menuitem"
                          className="block rounded-lg px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-muted"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }
            return (
              <Link
                key={group.href}
                href={group.href!}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                  solid ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10",
                )}
              >
                {group.label}
              </Link>
            )
          })}
        </nav>

        {/* <div className="hidden lg:block">
          <Button
            render={<Link href="/home-evaluation" />}
            nativeButton={false}
            variant={solid ? "default" : "secondary"}
            size="lg"
            className={cn(!solid && "bg-white text-foreground hover:bg-white/90")}
          >
            Free Home Evaluation
          </Button>
        </div> */}

        <Sheet>
          <SheetTrigger
            aria-label="Open menu"
            className={cn(
              "flex size-10 items-center justify-center rounded-lg lg:hidden",
              solid ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10",
            )}
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-serif">Makdas Chaudhry</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pb-8">
              {navGroups.map((group) => {
                if (group.children) {
                  return (
                    <Accordion key={group.label}>
                      <AccordionItem value={group.label} className="border-none">
                        <AccordionTrigger className="py-3 text-base font-medium hover:no-underline">
                          {group.label}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="flex flex-col gap-1 pl-4">
                            {group.children.map((child) => (
                              <SheetClose
                                key={child.href}
                                render={<Link href={child.href} />}
                                nativeButton={false}
                                className="rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              >
                                {child.label}
                              </SheetClose>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  )
                }
                return (
                  <SheetClose
                    key={group.href}
                    render={<Link href={group.href!} />}
                    nativeButton={false}
                    className="rounded-lg px-2 py-3 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {group.label}
                  </SheetClose>
                )
              })}
              <SheetClose
                render={<Link href="/home-evaluation" />}
                nativeButton={false}
                className={cn(buttonVariants({ size: "lg" }), "mt-4 w-full")}
              >
                Free Home Evaluation
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
