export interface MarketArea {
  slug: string
  name: string
  description: string
  image: string
}

export const marketAreas: MarketArea[] = [
  {
    slug: "toronto",
    name: "Toronto",
    description: "From the waterfront to midtown, the city's most storied and sought-after neighborhoods.",
    image: "/images/market-toronto.png",
  },
  {
    slug: "north-york",
    name: "North York",
    description: "Established family neighborhoods alongside a fast-growing midtown condo market.",
    image: "/images/market-north-york.png",
  },
  {
    slug: "etobicoke",
    name: "Etobicoke",
    description: "Lakeside living, waterfront trails, and some of the city's best value per square foot.",
    image: "/images/market-etobicoke.png",
  },
  {
    slug: "scarborough",
    name: "Scarborough",
    description: "Diverse, spacious, and defined by dramatic natural landscapes like the Bluffs.",
    image: "/images/market-scarborough.png",
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    description: "A thriving second downtown with modern towers and family-friendly suburbs.",
    image: "/images/market-mississauga.png",
  },
  {
    slug: "vaughan",
    name: "Vaughan",
    description: "New-build luxury and master-planned communities just north of the city.",
    image: "/images/market-vaughan.png",
  },
  {
    slug: "markham",
    name: "Markham",
    description: "Top-ranked schools and elegant family homes in one of the GTA's fastest-growing regions.",
    image: "/images/market-markham.png",
  },
  {
    slug: "oakville",
    name: "Oakville",
    description: "Charming lakeside streets, a historic downtown, and some of the region's finest estates.",
    image: "/images/market-oakville.png",
  },
]
