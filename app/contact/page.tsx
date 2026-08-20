import type { Metadata } from "next"
import Image from "next/image"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { PageBanner } from "@/components/page-banner"
import { SectionHeading } from "@/components/section-heading"
import { agent } from "@/data/agent"

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${agent.name}, ${agent.title}, for buying, selling, or leasing real estate in Toronto and the GTA.`,
}

const contactDetails = [
  { icon: Phone, label: "Phone", value: agent.phone, href: `tel:${agent.phone.replace(/[^\d+]/g, "")}` },
  { icon: Mail, label: "Email", value: agent.email, href: `mailto:${agent.email}` },
  {
    icon: MapPin,
    label: "Office",
    value: `${agent.office.address}, ${agent.office.city}`,
  },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 9am – 7pm" },
]

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Let's talk about your next move"
        description="Whether you have a question or you're ready to get started, Makdas typically responds within one business day."
        image="/images/contact.png"
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Reach Makdas directly"
              description="Prefer to call or email? Makdas and her team are ready to help with any real estate question, big or small."
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-secondary">
              <Image
                src={agent.portrait || "/placeholder.svg"}
                alt={`Portrait of ${agent.name}`}
                fill
                className="object-cover object-top"
              />
            </div>
            <ul className="flex flex-col gap-5">
              {contactDetails.map((item) => (
                <li key={item.label} className="flex items-start gap-4 border-t border-border pt-5">
                  <item.icon className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} className="mt-1 block text-base text-foreground hover:text-accent">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-base text-foreground">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="Send a Message"
              title="Tell Makdas about your goals"
              className="mb-8"
            />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
