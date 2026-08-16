"use client"

import { useMemo, useState } from "react"
import { Calculator } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { calculateLandTransferTax } from "@/lib/tax-calculator"
import { formatPrice } from "@/lib/format"

export function TaxCalculator() {
  const [purchasePrice, setPurchasePrice] = useState("850000")
  const [isFirstTimeBuyer, setIsFirstTimeBuyer] = useState(true)
  const [isPrimaryResidence, setIsPrimaryResidence] = useState(true)

  const result = useMemo(() => {
    const price = Number(purchasePrice.replace(/[^0-9.]/g, "")) || 0
    return calculateLandTransferTax({
      purchasePrice: price,
      isFirstTimeBuyer,
      isPrimaryResidence,
    })
  }, [purchasePrice, isFirstTimeBuyer, isPrimaryResidence])

  return (
    <div className="grid grid-cols-1 gap-8 rounded-sm border border-border bg-card p-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <div className="flex items-center gap-2">
          <Calculator className="size-5 text-accent" />
          <p className="font-serif text-xl">Estimate your closing costs</p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          A simplified estimate of Ontario and Toronto land transfer tax for a residential purchase.
        </p>
        <FieldGroup className="mt-6">
          <Field>
            <FieldLabel htmlFor="purchasePrice">Purchase Price</FieldLabel>
            <Input
              id="purchasePrice"
              inputMode="numeric"
              value={purchasePrice}
              onChange={(event) => setPurchasePrice(event.target.value)}
              placeholder="850000"
            />
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              id="isFirstTimeBuyer"
              checked={isFirstTimeBuyer}
              onCheckedChange={(checked) => setIsFirstTimeBuyer(checked === true)}
            />
            <FieldLabel htmlFor="isFirstTimeBuyer" className="font-normal">
              I am a first-time home buyer
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              id="isPrimaryResidence"
              checked={isPrimaryResidence}
              onCheckedChange={(checked) => setIsPrimaryResidence(checked === true)}
            />
            <FieldLabel htmlFor="isPrimaryResidence" className="font-normal">
              This will be my primary residence
            </FieldLabel>
          </Field>
        </FieldGroup>
      </div>

      <div className="flex flex-col justify-between rounded-sm bg-secondary p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-sm text-muted-foreground">Ontario Land Transfer Tax</span>
            <span className="font-medium text-foreground">{formatPrice(result.ontarioTax)}</span>
          </div>
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-sm text-muted-foreground">Toronto Land Transfer Tax</span>
            <span className="font-medium text-foreground">{formatPrice(result.torontoTax)}</span>
          </div>
          {result.totalRebate > 0 ? (
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="text-sm text-muted-foreground">First-Time Buyer Rebate</span>
              <span className="font-medium text-accent">-{formatPrice(result.totalRebate)}</span>
            </div>
          ) : null}
        </div>
        <div className="mt-6 flex items-baseline justify-between">
          <span className="text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Estimated Total
          </span>
          <span className="font-serif text-3xl text-foreground">{formatPrice(result.totalEstimatedTax)}</span>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          This is a simplified estimate for illustrative purposes only and does not constitute tax or legal
          advice. Speak with Makdas and your lawyer for a precise calculation.
        </p>
      </div>
    </div>
  )
}
