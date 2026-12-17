# Forms → Google Sheets backup

Every form saves to the CRM (`docs/DEPLOY.md`) **and** to this Sheet, in parallel. The Sheet is the backup copy.

## Keys (runtime, no rebuild)

Set in `public_html/php/config.php` (see `docs/DEPLOY.md`):

| Key | Value |
| --- | --- |
| `google_script_url` | Web app URL ending in `/exec` |
| `forms_token` | Same as `TOKEN` in Apps Script |

Local dev: `NEXT_PUBLIC_DEV_GOOGLE_SCRIPT_URL` / `NEXT_PUBLIC_DEV_FORMS_TOK` in `.env.local`.

## Fix “thank you but sheet empty”

The site shows thank-you when the CRM or the Sheet saved the lead. If the Sheet stays empty, the **web app deploy**, **sheet access** or `config.php` keys are wrong.

### Do this again carefully

1. Open **this** spreadsheet (not a blank script project):  
   https://docs.google.com/spreadsheets/d/1rakD_eH7zhVXTZj-EqhYDMZEDFRCeHvzLdSyhzh73wc/edit  
2. **Extensions → Apps Script** (must open from the Sheet).
3. Replace all code with `docs/forms/google-apps-script.js` → Save.
4. Run **`testWrite`** from the dropdown → authorize if asked.  
   Check the **Leads** tab — you should see a row “Editor Test” with phone `+91 90000 00000` (not `#ERROR!`).  
   If that fails, stop and fix authorization first.
5. Run **`setupHeaders`** once (creates the Leads tab; old tabs are not touched).
6. **Deploy → Manage deployments → Edit (pencil) → New version → Deploy**  
   (or New deployment if first time)  
   - Type: **Web app**  
   - Execute as: **Me**  
   - Who has access: **Anyone**  
7. Copy the new `/exec` URL into `public_html/php/config.php` as `google_script_url`.
8. No rebuild needed.
9. Submit a form again.

### Quick health check

Open the `/exec` URL in a browser. You should see:

```json
{"ok":true,"service":"digi-carotene-forms"}
```

If you see Google’s “Page not found / unable to open the file”, the deployment is wrong — redeploy from the Sheet-bound script.

## Tab

One tab, **Leads**, for every form. Columns: `submitted_at`, `source`, `page_url`, `name`, `email`, `phone`, `company`, `website`, `city`, `campaign`, `details`.

- `source`: which form — `website_contact_page`, `website_contact_popup`, `website_enquiry_popup`, `website_growth_audit_page`, `website_growth_audit_popup`, `website_quote_form`, `website_quote_popup` (same value as `leads.source_detail` in the CRM).
- `page_url`: the page the form was filled on (same as `leads.source_url`).
- `details`: every other answer, one `key: value` per line.

The old Growth Audit / Enquiry / Contact tabs are no longer written to.
