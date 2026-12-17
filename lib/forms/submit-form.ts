import type { PublicConfig } from "@/lib/forms/public-config"
import { compactDetails, type WebsiteLead } from "@/lib/forms/lead-types"

/** Body for the Apps Script `doPost` (docs/forms/google-apps-script.js): one row on the "Leads" tab. */
function buildBody(lead: WebsiteLead, pageUrl: string, token: string): string {
  const details = Object.entries(compactDetails(lead.details))
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n")

  return JSON.stringify({
    form: "lead",
    token,
    submitted_at: new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    }),
    source: lead.form,
    page_url: pageUrl,
    name: lead.name.trim(),
    email: lead.email?.trim() ?? "",
    phone: lead.phone?.trim() ?? "",
    company: lead.company?.trim() ?? "",
    website: lead.website?.trim() ?? "",
    city: lead.city?.trim() ?? "",
    campaign: lead.campaign?.trim() ?? "",
    details,
  })
}

/**
 * Backup copy of a lead in the Google Sheet (Apps Script web app, docs/forms/SETUP.md).
 * True only when the script answers `{ ok: true }`.
 */
export async function submitLeadToSheet(
  lead: WebsiteLead,
  pageUrl: string,
  config: PublicConfig
): Promise<boolean> {
  if (!config.sheetsUrl) return false

  try {
    // text/plain avoids a CORS preflight. Apps Script runs doPost, then redirects to its JSON answer.
    const response = await fetch(config.sheetsUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: buildBody(lead, pageUrl, config.sheetsToken),
      redirect: "follow",
      // The thank-you page can open before the Sheet answers; keep the request alive.
      keepalive: true,
    })
    const answer: unknown = await response.json()
    const ok =
      typeof answer === "object" &&
      answer !== null &&
      (answer as { ok?: unknown }).ok === true
    if (!ok) console.error("[forms] sheet backup refused", answer)
    return ok
  } catch (error) {
    console.error("[forms] sheet backup failed", error)
    return false
  }
}
