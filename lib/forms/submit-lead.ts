import { loadPublicConfig, type PublicConfig } from "@/lib/forms/public-config"
import {
  compactDetails,
  currentPageUrl,
  type WebsiteLead,
  type WebsiteLeadForm,
} from "@/lib/forms/lead-types"
import { submitLeadToSheet } from "@/lib/forms/submit-form"

export type { WebsiteLead, WebsiteLeadForm }

export type SubmitLeadResult =
  | { ok: true }
  | { ok: false; reason: "config" | "rate_limited" | "invalid" | "network" }

const RPC_PATH = "/rest/v1/rpc/submit_website_lead"

function reasonFor(status: number, body: string): SubmitLeadResult {
  if (body.includes("rate_limited"))
    return { ok: false, reason: "rate_limited" }
  if (status === 400) return { ok: false, reason: "invalid" }
  return { ok: false, reason: "network" }
}

/** Sends a website lead to the CRM through the `submit_website_lead` RPC. */
async function submitToCrm(
  lead: WebsiteLead,
  pageUrl: string,
  config: PublicConfig
): Promise<SubmitLeadResult> {
  if (!config.supabaseUrl || !config.supabasePublishableKey) {
    return { ok: false, reason: "config" }
  }

  const body = {
    p_form: lead.form,
    p_name: lead.name.trim(),
    p_email: lead.email?.trim() || null,
    p_phone: lead.phone?.trim() || null,
    p_company: lead.company?.trim() || null,
    p_website: lead.website?.trim() || null,
    p_city: lead.city?.trim() || null,
    p_campaign: lead.campaign?.trim() || null,
    p_page_url: pageUrl || null,
    p_details: compactDetails(lead.details),
    p_honeypot: lead.honeypot?.trim() || null,
  }

  try {
    const response = await fetch(`${config.supabaseUrl}${RPC_PATH}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: config.supabasePublishableKey,
      },
      body: JSON.stringify(body),
    })
    if (response.ok) return { ok: true }
    const text = await response.text()
    console.error(
      `[forms] lead not saved (${response.status})`,
      text.slice(0, 300)
    )
    return reasonFor(response.status, text)
  } catch (error) {
    console.error("[forms] lead request failed", error)
    return { ok: false, reason: "network" }
  }
}

/**
 * Sends the lead to the CRM and, as a backup, to the Google Sheet, in parallel.
 * Answers as soon as the CRM saves; the slower Sheet copy finishes in the background.
 * If the CRM fails, waits for the Sheet, so a CRM outage never loses a lead.
 */
export async function submitLead(lead: WebsiteLead): Promise<SubmitLeadResult> {
  const config = await loadPublicConfig()
  if (!config) return { ok: false, reason: "config" }
  if (lead.honeypot?.trim()) return { ok: true }

  const pageUrl = currentPageUrl()
  const sheetCopy = submitLeadToSheet(lead, pageUrl, config)
  const crm = await submitToCrm(lead, pageUrl, config)
  if (crm.ok) return crm

  if (await sheetCopy) {
    console.error("[forms] CRM save failed; lead kept in the sheet backup", crm)
    return { ok: true }
  }
  return crm
}

/** Short message for the form's error line. */
export function submitLeadErrorMessage(result: SubmitLeadResult): string {
  if (result.ok) return ""
  if (result.reason === "rate_limited") {
    return "We're getting a lot of requests right now. Please try again in a few minutes."
  }
  if (result.reason === "invalid")
    return "Please check your details and try again."
  return "We couldn't send that just now."
}
