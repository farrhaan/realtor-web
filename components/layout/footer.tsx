import Link from "next/link"
import { AtSign, Link2, Phone, Mail, MapPin } from "lucide-react"
import { agent } from "@/data/agent"

const footerColumns = [
  {
    title: "Buy",
    links: [
      { label: "Residential", href: "/buy/residential" },
      { label: "Commercial", href: "/buy/commercial" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "Residential", href: "/sell/residential" },
      { label: "Commercial", href: "/sell/commercial" },
    ],
  },
  {
    title: "Lease",
    links: [
      { label: "Residential", href: "/lease/residential" },
      { label: "Commercial", href: "/lease/commercial" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Listings", href: "/listings" },
      { label: "First-Time Buyers", href: "/first-time-buyers" },
      { label: "Home Staging", href: "/home-staging" },
      { label: "Home Evaluation", href: "/home-evaluation" },
      { label: "Tax Calculator", href: "/tax-calculator" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-2xl tracking-tight">
              {agent.name}
            </Link>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
              {agent.title}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {agent.shortBio}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {agent.social.instagram && (
                <a
                  href={agent.social.instagram}
                  aria-label="Instagram"
                  className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent"
                >
                  <AtSign className="size-4" />
                </a>
              )}
              {agent.social.linkedin && (
                <a
                  href={agent.social.linkedin}
                  aria-label="LinkedIn"
                  className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent"
                >
                  <Link2 className="size-4" />
                </a>
              )}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground/50">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground/50">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`} className="hover:text-accent">
                  {agent.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`mailto:${agent.email}`} className="hover:text-accent">
                  {agent.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {agent.office.address}
                  <br />
                  {agent.office.city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-primary-foreground/10 pt-8 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {agent.name}, {agent.title}. All rights reserved.
          </p>
          <p>
            Independently owned and operated. Not intended to solicit properties already listed. Demo content for
            illustrative purposes.
          </p>
        </div>
      </div>
    </footer>
  )
}
