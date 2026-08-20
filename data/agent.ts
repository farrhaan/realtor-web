import type { Agent } from "@/types/agent"

export const agent: Agent = {
  name: "Makdas Chaudhry",
  title: "REALTOR®",
  designation: "Sales Representative",
  shortBio:
    "Makdas Chaudhry helps buyers, sellers, and investors navigate Toronto and GTA real estate with clarity, discretion, and results.",
  bio: [
    "Makdas Chaudhry has spent over a decade guiding clients through some of Toronto's most competitive real estate transactions. Her approach blends deep neighborhood knowledge with a calm, strategic hand — whether she's negotiating on behalf of a first-time buyer or positioning a commercial property for sale.",
    "Raised in the city she now serves, Makdas brings an insider's understanding of Toronto's shifting neighborhoods, from the established streets of Rosedale to the rapidly evolving waterfront. Her clients return to her — and refer her — because she treats every transaction, large or small, with the same level of care.",
    "Today, Makdas leads a boutique practice built on discretion, precision, and long-term relationships rather than transaction volume. She is known throughout the GTA for her calm negotiation style and her refusal to let a deal move faster than her clients' comfort.",
  ],
  phone: "+1 647-978-9287",
  email: "makdasc@yahoo.com",
  office: {
    name: "RE/MAX EXCELLENCE REAL ESTATE",
    address: "[address here]",
    city: "Toronto",
  },
  areasServed: [
    "Toronto",
    "North York",
    "Etobicoke",
    "Scarborough",
    "Mississauga",
    "Vaughan",
    "Markham",
    "Oakville",
  ],
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Transactions Closed", value: "30+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Markets Served", value: "Toronto & GTA" },
  ],
  awards: [
    { title: "Top 1% REALTOR, Greater Toronto", issuer: "Toronto Regional Real Estate Board", year: "2023" },
    { title: "Platinum Sales Award", issuer: "Kessler Realty Group", year: "2022" },
    { title: "Excellence in Client Service", issuer: "Ontario Real Estate Association", year: "2021" },
  ],
  memberships: [
    "Toronto Regional Real Estate Board (TRREB)",
    "Ontario Real Estate Association (OREA)",
    "Canadian Real Estate Association (CREA)",
  ],
  portrait: "/images/agent-portrait.jpg",
  portraitAlt: "/images/agent-portrait-alt.jpg",
  social: {
    instagram: "https://www.instagram.com/makdas_chaudhry/",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
  },
}
