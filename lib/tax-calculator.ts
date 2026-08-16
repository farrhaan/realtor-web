/**
 * Land transfer tax estimate for a Toronto residential purchase.
 *
 * This is a simplified, isolated estimate for illustrative purposes only —
 * it is not tax or legal advice. Rates approximate published Ontario and
 * City of Toronto brackets as of this writing and should be revisited
 * before this is used for anything beyond a rough estimate.
 */

export interface TaxCalculatorInput {
  purchasePrice: number
  isFirstTimeBuyer: boolean
  isPrimaryResidence: boolean
}

export interface TaxCalculatorResult {
  ontarioTax: number
  torontoTax: number
  ontarioRebate: number
  torontoRebate: number
  totalBeforeRebate: number
  totalRebate: number
  totalEstimatedTax: number
}

const ONTARIO_MAX_REBATE = 4000
const TORONTO_MAX_REBATE = 4475

function bracketTax(price: number): number {
  const brackets: [number, number][] = [
    [55000, 0.005],
    [250000, 0.01],
    [400000, 0.015],
    [2000000, 0.02],
    [Infinity, 0.025],
  ]

  let tax = 0
  let lastCap = 0

  for (const [cap, rate] of brackets) {
    if (price <= lastCap) break
    const taxableAtThisRate = Math.min(price, cap) - lastCap
    tax += taxableAtThisRate * rate
    lastCap = cap
  }

  return Math.round(tax)
}

export function calculateLandTransferTax(input: TaxCalculatorInput): TaxCalculatorResult {
  const { purchasePrice, isFirstTimeBuyer, isPrimaryResidence } = input

  const ontarioTax = bracketTax(purchasePrice)
  const torontoTax = bracketTax(purchasePrice)
  const totalBeforeRebate = ontarioTax + torontoTax

  const eligibleForRebate = isFirstTimeBuyer && isPrimaryResidence

  const ontarioRebate = eligibleForRebate ? Math.min(ontarioTax, ONTARIO_MAX_REBATE) : 0
  const torontoRebate = eligibleForRebate ? Math.min(torontoTax, TORONTO_MAX_REBATE) : 0
  const totalRebate = ontarioRebate + torontoRebate

  const totalEstimatedTax = Math.max(0, totalBeforeRebate - totalRebate)

  return {
    ontarioTax,
    torontoTax,
    ontarioRebate,
    torontoRebate,
    totalBeforeRebate,
    totalRebate,
    totalEstimatedTax,
  }
}
