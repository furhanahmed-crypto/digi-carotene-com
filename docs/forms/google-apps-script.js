/**
 * Digi Carotene — website forms → Google Sheet backup (one "Leads" tab).
 *
 * IMPORTANT: Create this from the Sheet itself:
 *   Sheet → Extensions → Apps Script  (container-bound)
 * Then Deploy → Manage deployments → Edit → New version → Deploy
 *   (or New deployment → Web app the first time)
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * TOKEN must match `forms_token` in public_html/php/config.php.
 * Every website form sends one row here and one lead to the CRM (see docs/DEPLOY.md).
 */

var SHEET_ID = "1rakD_eH7zhVXTZj-EqhYDMZEDFRCeHvzLdSyhzh73wc"
var TOKEN = "digi-carotene-2026"
var TAB = "Leads"

/** `source` = which form (website_contact_page, website_quote_popup, …); `page_url` = page it was filled on. */
var COLUMNS = [
  "submitted_at",
  "source",
  "page_url",
  "name",
  "email",
  "phone",
  "company",
  "website",
  "city",
  "campaign",
  "details",
]

function book_() {
  var active = SpreadsheetApp.getActiveSpreadsheet()
  if (active) return active
  return SpreadsheetApp.openById(SHEET_ID)
}

function tab_() {
  var book = book_()
  var sheet = book.getSheetByName(TAB) || book.insertSheet(TAB, 0)
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS)
  return sheet
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents
    if (!raw) return out_({ ok: false, error: "no body" })

    var data = JSON.parse(raw)
    if (data.token !== TOKEN) return out_({ ok: false, error: "bad token" })
    if (data.form !== "lead") return out_({ ok: false, error: "bad form" })

    var row = []
    for (var i = 0; i < COLUMNS.length; i++) {
      var value = data[COLUMNS[i]]
      row.push(value == null ? "" : String(value))
    }
    tab_().appendRow(row)

    return out_({ ok: true, tab: TAB })
  } catch (err) {
    return out_({ ok: false, error: String(err) })
  }
}

function doGet() {
  return out_({ ok: true, service: "digi-carotene-forms" })
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  )
}

/** Run once from the editor: creates the "Leads" tab with headers. Old tabs are left as they are. */
function setupHeaders() {
  tab_()
}

/** Run from the editor to prove sheet write works. */
function testWrite() {
  tab_().appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    "editor_test",
    "",
    "Editor Test",
    "test@example.com",
  ])
}

/**
 * Run ONCE from the editor: copies every row from the old Growth Audit, Enquiry and Contact tabs
 * into "Leads" (old tabs are kept). A second run does nothing.
 */
function migrateOldTabs() {
  var props = PropertiesService.getScriptProperties()
  if (props.getProperty("OLD_TABS_MIGRATED") === "yes") {
    Logger.log("Already migrated — nothing to do.")
    return
  }

  var book = book_()
  var leads = tab_()
  var rows = []
  var sources = [
    { tab: "Growth Audit", map: fromGrowthAudit_ },
    { tab: "Enquiry", map: fromEnquiry_ },
    { tab: "Contact", map: fromContact_ },
  ]

  for (var s = 0; s < sources.length; s++) {
    var sheet = book.getSheetByName(sources[s].tab)
    if (!sheet || sheet.getLastRow() < 2) continue
    var values = sheet.getDataRange().getValues()
    var headers = values[0]
    for (var r = 1; r < values.length; r++) {
      var rec = {}
      var empty = true
      for (var c = 0; c < headers.length; c++) {
        rec[headers[c]] = values[r][c]
        if (values[r][c] !== "" && values[r][c] !== null) empty = false
      }
      if (empty) continue
      var lead = sources[s].map(rec)
      lead.details = leftovers_(rec, lead.used) +
        "\nmigrated_from: " + sources[s].tab + " tab"
      rows.push(toRow_(lead))
    }
  }

  if (rows.length > 0) {
    leads
      .getRange(leads.getLastRow() + 1, 1, rows.length, COLUMNS.length)
      .setValues(rows)
  }
  props.setProperty("OLD_TABS_MIGRATED", "yes")
  Logger.log("Copied " + rows.length + " rows into Leads.")
}

function text_(value) {
  if (value === null || value === undefined) return ""
  if (value instanceof Date) {
    return Utilities.formatDate(value, "Asia/Kolkata", "dd/MM/yyyy, HH:mm:ss")
  }
  return String(value).trim()
}

function toRow_(lead) {
  var row = []
  for (var i = 0; i < COLUMNS.length; i++) row.push(text_(lead[COLUMNS[i]]))
  return row
}

/** Every column the mapping did not use, as `key: value` lines. */
function leftovers_(rec, used) {
  var lines = []
  for (var key in rec) {
    if (used.indexOf(key) !== -1) continue
    var value = text_(rec[key])
    if (value) lines.push(key + ": " + value)
  }
  return lines.join("\n")
}

function fromGrowthAudit_(r) {
  return {
    submitted_at: r.submitted_at,
    source:
      text_(r.cta_location) === "growth_audit_page"
        ? "website_growth_audit_page"
        : "website_growth_audit_popup",
    page_url: r.page_url,
    name: r.full_name,
    email: r.email,
    phone: r.phone,
    company: r.business_name,
    website: r.website_url,
    city: [text_(r.city), text_(r.country)].filter(String).join(", "),
    campaign: r.utm_campaign,
    used: ["submitted_at", "page_url", "full_name", "email", "phone",
      "business_name", "website_url", "city", "country", "utm_campaign"],
  }
}

function fromEnquiry_(r) {
  var old = text_(r.source)
  var source = "website_enquiry_popup"
  if (old === "web_quote_hyderabad_form") source = "website_quote_form"
  else if (old.indexOf("web_quote") === 0) source = "website_quote_popup"
  return {
    submitted_at: r.submitted_at,
    source: source,
    page_url: "",
    name: r.name,
    email: r.email,
    phone: r.phone,
    used: ["submitted_at", "name", "email", "phone"],
  }
}

function fromContact_(r) {
  return {
    submitted_at: r.submitted_at,
    source:
      text_(r.source) === "contact_page"
        ? "website_contact_page"
        : "website_contact_popup",
    page_url: "",
    name: r.name,
    email: r.email,
    phone: r.phone,
    company: r.business,
    website: r.website,
    city: r.country,
    used: ["submitted_at", "name", "email", "phone", "business", "website", "country"],
  }
}
