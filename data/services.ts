export interface WhyChooseItem {
  title: string
  description: string
}

export const whyChooseMe: WhyChooseItem[] = [
  {
    title: "Local Expertise",
    description:
      "A deep, street-by-street understanding of Toronto and GTA neighborhoods, built over more than a decade of transactions.",
  },
  {
    title: "Strategic Marketing",
    description:
      "Every listing is professionally photographed, positioned, and marketed to reach the right buyers, not just the most buyers.",
  },
  {
    title: "Negotiation",
    description:
      "Calm, disciplined representation at the table — protecting your interests from offer to closing.",
  },
  {
    title: "Personalized Service",
    description:
      "A tailored experience from your first conversation through closing day, with direct access every step of the way.",
  },
]

export interface ServiceBlock {
  key: "residential" | "commercial"
  title: string
  description: string
  image: string
  cta: string
  href: string
}

export const serviceBlocks: ServiceBlock[] = [
  {
    key: "residential",
    title: "Residential",
    description: "Buying, selling, leasing or investing? Get knowledgeable representation from property search through negotiation and closing.",
    image: "/images/residential-block.png",
    cta: "Explore Residential",
    href: "/buy/residential",
  },
  {
    key: "commercial",
    title: "Commercial",
    description: "Strategic representation for businesses, landlords and investors buying, selling or leasing commercial real estate.",
    image: "/images/commercial-block.png",
    cta: "Explore Commercial",
    href: "/buy/commercial",
  },
]
