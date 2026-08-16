"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitContact } from "@/lib/hubspot"

export function ContactForm() {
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
      message: String(form.get("message") ?? ""),
    })
    setStatus("success")
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-border bg-card p-8">
        <p className="font-serif text-2xl">Thank you for reaching out</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Makdas has received your message and will be in touch shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-8">
      <FieldGroup>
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
            rows={5}
            required
            placeholder="Tell Makdas a bit about what you're looking for..."
          />
        </Field>
        <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
          {status === "loading" ? (
            <Loader2 className="animate-spin" data-icon="inline-start" />
          ) : (
            <Send data-icon="inline-start" />
          )}
          {status === "loading" ? "Sending" : "Send Message"}
        </Button>
      </FieldGroup>
    </form>
  )
}
