import type { Testimonial } from "@/types/testimonial"

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    type: "written",
    clientName: "Sarah & Mitchell Foster",
    propertyType: "Detached Home, Forest Hill",
    review:
      "Makdas guided us through a competitive bidding process with a level head that kept us calm and focused. We closed on our dream home two weeks ahead of schedule.",
    date: "March 2024",
    rating: 5,
    location: "Forest Hill, Toronto",
  },
  {
    id: "t-2",
    type: "video",
    clientName: "Daniel Cho",
    propertyType: "Condo, Waterfront",
    review:
      "Selling our condo felt effortless. Makdas's marketing brought in multiple offers within the first week.",
    date: "January 2024",
    rating: 5,
    location: "Waterfront, Toronto",
    videoThumbnail: "/images/testimonial-video-01.png",
  },
  {
    id: "t-3",
    type: "written",
    clientName: "Priya Nathan",
    propertyType: "Townhouse, Wychwood",
    review:
      "As a first-time buyer, I had a hundred questions. Makdas answered every one of them, patiently, and never once made me feel rushed into a decision.",
    date: "November 2023",
    rating: 5,
    location: "Wychwood, Toronto",
  },
  {
    id: "t-4",
    type: "written",
    clientName: "The Alvarez Family",
    propertyType: "Detached Home, Rosedale",
    review:
      "We interviewed three agents before choosing Makdas. Her market knowledge and negotiation strategy were on another level — she saved us well over asking on our purchase.",
    date: "September 2023",
    rating: 5,
    location: "Rosedale, Toronto",
  },
  {
    id: "t-5",
    type: "video",
    clientName: "James Whitfield",
    propertyType: "Commercial Office, Financial District",
    review:
      "Makdas handled the sale of our office space with total professionalism, coordinating around our operating schedule without a single hiccup.",
    date: "July 2023",
    rating: 5,
    location: "Financial District, Toronto",
    videoThumbnail: "/images/testimonial-video-02.png",
  },
  {
    id: "t-6",
    type: "written",
    clientName: "Michelle Tran",
    propertyType: "Semi-Detached, The Beaches",
    review:
      "From staging to closing, Makdas's team made every step feel considered. Our home sold for $140,000 over asking.",
    date: "May 2023",
    rating: 5,
    location: "The Beaches, Toronto",
  },
  {
    id: "t-7",
    type: "written",
    clientName: "Robert & Elaine Kim",
    propertyType: "Detached Home, Port Credit",
    review:
      "We relocated from Vancouver and Makdas made us feel like we understood the Toronto market within a week. Truly exceptional service.",
    date: "February 2023",
    rating: 5,
    location: "Port Credit, Mississauga",
  },
  {
    id: "t-8",
    type: "written",
    clientName: "Farah Osei",
    propertyType: "Condo, Mimico",
    review:
      "Makdas's attention to detail on the inquiry and closing paperwork gave us total peace of mind as first-time investors.",
    date: "December 2022",
    rating: 5,
    location: "Mimico, Etobicoke",
  },
]

export const writtenTestimonials = testimonials.filter((t) => t.type === "written")
export const videoTestimonials = testimonials.filter((t) => t.type === "video")
