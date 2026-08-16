export function formatPrice(price: number, transactionType?: "sale" | "lease"): string {
  const formatted = new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(price)
  return transactionType === "lease" ? `${formatted}/mo` : formatted
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-CA").format(value)
}

export function formatCompactPrice(price: number): string {
  if (price >= 1_000_000) {
    return `$${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 2)}M`
  }
  if (price >= 1_000) {
    return `$${Math.round(price / 1000)}K`
  }
  return `$${price}`
}
