/** One key per website form or popup. Must match `leads.source_detail` in the CRM (sm-app migration 129). */
export type WebsiteLeadForm =
  | "website_contact_page"
  | "website_contact_popup"
  | "website_enquiry_popup"
  | "website_growth_audit_page"
  | "website_growth_audit_popup"
  | "website_quote_form"
  | "website_quote_popup"

type DetailValue = string | number | boolean | string[] | undefined | null

export type WebsiteLead = {
  form: WebsiteLeadForm
  name: string
  email?: string
  phone?: string
  company?: string
  website?: string
  city?: string
  /** utm_campaign, so CRM assignment rules can match it. */
  campaign?: string
  /** Other answers; saved as one note on the lead and one Sheet cell. */
  details?: Record<string, DetailValue>
  /** Hidden field: bots fill it. */
  honeypot?: string
}

const MAX_DETAIL_LENGTH = 2000
const MAX_PAGE_URL_LENGTH = 500

function flatten(value: DetailValue): string {
  if (value === undefined || value === null) return ""
  if (Array.isArray(value)) return value.join(", ")
  return String(value).slice(0, MAX_DETAIL_LENGTH)
}

/** Non-empty answers as plain strings. */
export function compactDetails(
  details: WebsiteLead["details"]
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(details ?? {})
      .map(([key, value]) => [key, flatten(value).trim()] as const)
      .filter(([, value]) => value.length > 0)
  )
}

/** Full URL of the page the form was filled on (path + query, so UTMs stay). */
export function currentPageUrl(): string {
  if (typeof window === "undefined") return ""
  return window.location.href.slice(0, MAX_PAGE_URL_LENGTH)
}
