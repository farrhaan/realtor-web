"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitPropertyInquiry } from "@/lib/hubspot"

export function PropertyInquiryForm({ listingId }: { listingId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("loading")
    const form = new FormData(event.currentTarget)
    await submitPropertyInquiry({
      listingId,
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      message: String(form.get("message") ?? ""),
    })
    setStatus("success")
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-border bg-card p-6">
        <p className="font-serif text-xl">Thank you for your inquiry</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Makdas will be in touch with you shortly to arrange next steps.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-6">
      <p className="font-serif text-xl">Request more information</p>
      <FieldGroup className="mt-4">
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input id="name" name="name" required placeholder="Jane Doe" />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" name="email" type="email" required placeholder="jane@example.com" />
        </Field>
        <Field>
          <FieldLabel htmlFor="phone">Phone</FieldLabel>
          <Input id="phone" name="phone" type="tel" placeholder="(416) 555-0100" />
        </Field>
        <Field>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={4}
            placeholder="I'd like to book a private viewing..."
            defaultValue="I'd like more information about this property."
          />
        </Field>
        <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
          {status === "loading" ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Send data-icon="inline-start" />}
          {status === "loading" ? "Sending" : "Send Inquiry"}
        </Button>
      </FieldGroup>
    </form>
  )
}
