"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitContact } from "@/lib/hubspot"

interface SellerLeadFormProps {
  category: "residential" | "commercial"
}

export function SellerLeadForm({ category }: SellerLeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("loading")
    const form = new FormData(event.currentTarget)
    await submitContact({
      firstName: String(form.get("firstName") ?? ""),
      lastName: String(form.get("lastName") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      message: `[${category === "commercial" ? "Commercial" : "Residential"} Seller Lead] Address: ${String(
        form.get("address") ?? "",
      )}. ${String(form.get("message") ?? "")}`,
    })
    setStatus("success")
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-border bg-card p-8">
        <p className="font-serif text-xl">Thank you for reaching out</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Makdas will review your property details and be in touch within one business day to discuss next
          steps.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-8">
      <p className="font-serif text-xl">Request a confidential consultation</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Share a few details about your property and Makdas will follow up to schedule a walkthrough.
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
        <Field>
          <FieldLabel htmlFor="address">Property Address</FieldLabel>
          <Input id="address" name="address" required placeholder="123 Main Street, Toronto" />
        </Field>
        <Field>
          <FieldLabel htmlFor="message">Tell Makdas About Your Property</FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Property type, timeline, and anything else that would help prepare for our conversation."
          />
        </Field>
        <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
          {status === "loading" ? (
            <Loader2 className="animate-spin" data-icon="inline-start" />
          ) : (
            <Send data-icon="inline-start" />
          )}
          {status === "loading" ? "Sending" : "Request Consultation"}
        </Button>
      </FieldGroup>
    </form>
  )
}
