"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { submitHomeEvaluation } from "@/lib/hubspot"

const propertyTypes = ["Detached House", "Semi-Detached", "Townhouse", "Condo", "Multi-Unit"]

export function HomeEvaluationForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")
  const [propertyType, setPropertyType] = useState(propertyTypes[0])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("loading")
    const form = new FormData(event.currentTarget)
    await submitHomeEvaluation({
      firstName: String(form.get("firstName") ?? ""),
      lastName: String(form.get("lastName") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      propertyAddress: String(form.get("propertyAddress") ?? ""),
      city: String(form.get("city") ?? ""),
      propertyType,
      bedrooms: String(form.get("bedrooms") ?? ""),
      bathrooms: String(form.get("bathrooms") ?? ""),
      squareFootage: String(form.get("squareFootage") ?? ""),
      notes: String(form.get("notes") ?? ""),
    })
    setStatus("success")
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-border bg-card p-8">
        <p className="font-serif text-xl">Thank you for your request</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Makdas will prepare a comparative market analysis for your property and reach out within one
          business day with your complimentary evaluation.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-8">
      <p className="font-serif text-xl">Request your free home evaluation</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Tell us about your property and Makdas will prepare a complimentary, no-obligation market
        evaluation.
      </p>
      <FieldGroup className="mt-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>
            <Input id="firstName" name="firstName" required placeholder="Jane" />
          </Field>
          <Field>
            <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
            <Input id="lastName" name="lastName" required placeholder="Doe" />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" name="email" type="email" required placeholder="jane@example.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="phone">Phone</FieldLabel>
            <Input id="phone" name="phone" type="tel" required placeholder="(416) 555-0100" />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="propertyAddress">Property Address</FieldLabel>
            <Input id="propertyAddress" name="propertyAddress" required placeholder="123 Main Street" />
          </Field>
          <Field>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" name="city" required placeholder="Toronto" />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Field>
            <FieldLabel htmlFor="propertyType">Property Type</FieldLabel>
            <Select value={propertyType} onValueChange={(value) => setPropertyType(value as string)}>
              <SelectTrigger id="propertyType" className="w-full">
                <SelectValue>{(value: string) => value}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="bedrooms">Bedrooms</FieldLabel>
            <Input id="bedrooms" name="bedrooms" type="number" min="0" placeholder="3" />
          </Field>
          <Field>
            <FieldLabel htmlFor="bathrooms">Bathrooms</FieldLabel>
            <Input id="bathrooms" name="bathrooms" type="number" min="0" placeholder="2" />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="squareFootage">Approximate Square Footage</FieldLabel>
          <Input id="squareFootage" name="squareFootage" placeholder="2,200 sq ft" />
        </Field>
        <Field>
          <FieldLabel htmlFor="notes">Anything Else Makdas Should Know?</FieldLabel>
          <Textarea id="notes" name="notes" rows={4} placeholder="Recent renovations, timeline, or goals for selling." />
        </Field>
        <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
          {status === "loading" ? (
            <Loader2 className="animate-spin" data-icon="inline-start" />
          ) : (
            <Send data-icon="inline-start" />
          )}
          {status === "loading" ? "Submitting" : "Get My Free Evaluation"}
        </Button>
      </FieldGroup>
    </form>
  )
}
