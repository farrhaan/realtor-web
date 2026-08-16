export interface NavSubLink {
  label: string
  href: string
}

export interface NavGroup {
  label: string
  href?: string
  children?: NavSubLink[]
}

export const navGroups: NavGroup[] = [
  { label: "About", href: "/about" },
  {
    label: "Buy",
    children: [
      { label: "Residential", href: "/buy/residential" },
      { label: "Commercial", href: "/buy/commercial" },
    ],
  },
  {
    label: "Sell",
    children: [
      { label: "Residential", href: "/sell/residential" },
      { label: "Commercial", href: "/sell/commercial" },
    ],
  },
  {
    label: "Lease",
    children: [
      { label: "Residential", href: "/lease/residential" },
      { label: "Commercial", href: "/lease/commercial" },
    ],
  },
  //  { label: "Listings", href: "/listings" },
  { label: "First Time Buyers", href: "/first-time-buyers" },
  { label: "Home Staging", href: "/home-staging" },
  { label: "Home Evaluation", href: "/home-evaluation" },
  { label: "Tax Calculator", href: "/tax-calculator" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
]
