/**
 * HubSpot abstraction layer.
 *
 * These functions currently simulate successful submissions with an
 * artificial delay. When HubSpot is connected, replace the internals
 * with real API calls — the call sites and return shape should not
 * need to change.
 */

export interface SubmissionResult {
  success: boolean
  message: string
}

function simulateSubmission(): Promise<SubmissionResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Submitted successfully." })
    }, 900)
  })
}

export interface ContactPayload {
  firstName: string
  lastName: string
  email: string
  phone?: string
  message: string
}

export async function submitContact(payload: ContactPayload): Promise<SubmissionResult> {
  return simulateSubmission()
}

export interface HomeEvaluationPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  propertyAddress: string
  city: string
  propertyType: string
  bedrooms: string
  bathrooms: string
  squareFootage: string
  notes?: string
}

export async function submitHomeEvaluation(payload: HomeEvaluationPayload): Promise<SubmissionResult> {
  return simulateSubmission()
}

export interface PropertyInquiryPayload {
  listingId: string
  name: string
  email: string
  phone?: string
  message: string
  preferredViewingDate?: string
}

export async function submitPropertyInquiry(payload: PropertyInquiryPayload): Promise<SubmissionResult> {
  return simulateSubmission()
}
