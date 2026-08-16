export interface FAQ {
  question: string
  answer: string
}

export const buyingFAQs: FAQ[] = [
  {
    question: "How much do I need for a down payment?",
    answer:
      "In Canada, minimum down payments range from 5% to 20% depending on purchase price. Properties over $1,000,000 typically require at least 20% down.",
  },
  {
    question: "How long does the buying process take?",
    answer:
      "From your first search to closing, most residential purchases take 30 to 90 days, depending on financing conditions and the seller's preferred closing date.",
  },
  {
    question: "Do I need to be pre-approved before we start looking?",
    answer:
      "Yes — a mortgage pre-approval clarifies your budget and strengthens your offer in a competitive market. We can connect you with trusted mortgage professionals.",
  },
  {
    question: "What costs should I expect beyond the purchase price?",
    answer:
      "Budget for land transfer tax, legal fees, home inspection, title insurance, and moving costs — typically 1.5% to 4% of the purchase price in total.",
  },
]

export const sellingFAQs: FAQ[] = [
  {
    question: "How do you determine my home's listing price?",
    answer:
      "We prepare a comparative market analysis using recent sales, active competition, and current market conditions to price your home strategically.",
  },
  {
    question: "Should I stage my home before listing?",
    answer:
      "Staging typically improves both sale price and time on market. We provide guidance on staging and can coordinate professional stagers when needed.",
  },
  {
    question: "How long will my home take to sell?",
    answer:
      "This depends on pricing, condition, and market conditions, but well-prepared homes in Toronto typically receive offers within 7 to 21 days.",
  },
  {
    question: "What are my closing costs as a seller?",
    answer:
      "Sellers typically pay commission, legal fees, and any agreed-upon adjustments — we'll walk you through a full net proceeds estimate before you list.",
  },
]

export const leaseFAQs: FAQ[] = [
  {
    question: "What documents do landlords typically require from tenants?",
    answer:
      "Most landlords request a rental application, proof of income, employment letter, credit check, and references from previous landlords.",
  },
  {
    question: "How much notice do I need to give before ending a lease?",
    answer:
      "In Ontario, tenants typically must provide 60 days' written notice before the end of a lease term to vacate.",
  },
  {
    question: "Can a landlord increase rent during a lease term?",
    answer:
      "No — rent increases can only take effect once every 12 months and must follow the provincial guideline unless otherwise exempted.",
  },
]

export const firstTimeBuyerFAQs: FAQ[] = [
  {
    question: "Am I eligible for the First-Time Home Buyer Incentive?",
    answer:
      "Eligibility depends on income, purchase price, and mortgage insurance status. We can help you understand which provincial and federal programs apply to you.",
  },
  {
    question: "Is the land transfer tax rebate automatic?",
    answer:
      "No — you must apply for the Ontario and Toronto first-time buyer rebates through your lawyer at closing. We'll make sure this is factored into your closing costs.",
  },
  {
    question: "Should I use the Home Buyers' Plan to withdraw from my RRSP?",
    answer:
      "Many first-time buyers use the Home Buyers' Plan to withdraw up to $60,000 tax-free from an RRSP for a down payment. Speak with a financial advisor to confirm it's right for you.",
  },
]
