export type TestimonialType = "written" | "video"

export interface Testimonial {
  id: string
  type: TestimonialType
  clientName: string
  propertyType?: string
  review: string
  date: string
  rating: number
  location?: string
  videoThumbnail?: string
}
