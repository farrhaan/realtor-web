import type { Agent } from "@/types/agent"

export const agent: Agent = {
  name: "Makdas Chaudhry",
  title: "REALTOR®",
  designation: "Sales Representative",
  shortBio:
    `Real Estate Decisions Deserve More Than a Sales Pitch.`
  ,
  bio: [
    "Makdas Chaudhry provides hands-on residential and commercial real estate representation focused on understanding each client’s goals, evaluating the market and negotiating the strongest possible outcome.",
    "Whether you’re purchasing your first home, selling a family property, acquiring an investment or finding a location for your business, you’ll receive practical advice throughout the process.",],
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
