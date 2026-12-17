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
 * Every website form sends one row here and one lead to the CRM (see docs/ARCHITECTURE.md).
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

/**
 * Cell value for one column. A leading apostrophe makes Sheets store plain text (it is not shown).
 * Without it "+91 98765 43210" becomes a broken formula (#ERROR!), and a visitor could submit a real one.
 */
function cell_(column, value) {
  if (value == null || value === "") return ""
  var text = String(value)
  var mustBeText = column === "phone" || /^[=+\-@]/.test(text)
  return mustBeText ? "'" + text : text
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
      row.push(cell_(COLUMNS[i], data[COLUMNS[i]]))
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
    cell_("phone", "+91 90000 00000"),
  ])
}
