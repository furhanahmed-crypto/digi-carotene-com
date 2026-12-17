# Deploy

**Hosting:** digicarotene.com runs on **Digi Carotene’s Hostinger** account (Apache / hPanel). There is no Node server and no GitHub Action — you build locally, then upload the static site by hand.

**Domain / path:** Hostinger → digicarotene.com → File Manager → `public_html/`

## Full deploy (every release)

### 1. Build on your machine

From the repo root:

```bash
bun run typecheck && bun run lint && bun run build
```

Or just:

```bash
bun run build
```

What `bun run build` does:

1. `next build` writes the static site into `out/`
2. `scripts/copy-hostinger-assets.mjs` then copies Hostinger files into that same `out/`:
   - `public/.htaccess` → `out/.htaccess`
   - `public/php/` → `out/php/` (`public-config.php` + `php/.htaccess`)

After a successful build, open `out/` and confirm you see at least:

- `index.html`
- `_next/`
- `.htaccess` (enable “Show hidden files” if needed)
- `php/public-config.php`
- `php/.htaccess`

`out/` must **not** contain `php/config.php`. That file stays on Hostinger only and is never in git or the build.

### 2. Open Hostinger File Manager

1. Log in to **Hostinger hPanel** for the Digi Carotene account.
2. Open the **digicarotene.com** website.
3. Open **Files** → **File Manager**.
4. Go to **`public_html/`** (this is the live site root).
5. Turn on **Show hidden files** so `.htaccess` is visible when you upload / overwrite.

### 3. Upload everything from `out/`

Upload **the contents of `out/`** into `public_html/` — not the `out` folder name itself.

Meaning: after upload, `public_html/index.html` should exist (not `public_html/out/index.html`).

You can:

- Select all files and folders inside `out/` and upload / drag them into `public_html/`, **or**
- Zip the **contents** of `out/`, upload the zip into `public_html/`, then extract there and delete the zip.

Overwrite existing site files when asked (`index.html`, route folders, `_next/`, assets, `.htaccess`, `php/public-config.php`, `php/.htaccess`, etc.).

### 4. Protect the live config (important)

When replacing `php/`, **do not delete** the live secrets file:

- Keep: `public_html/php/config.php` (created once by hand — see below)
- Overwrite / refresh: `public_html/php/public-config.php` and `public_html/php/.htaccess`

If File Manager replaces the whole `php/` folder, re-upload or restore `config.php` immediately, or forms will break.

### 5. Smoke-check after upload

1. Homepage: `https://digicarotene.com/`
2. A deep page (e.g. a service or landing URL) still loads
3. Forms config: `https://digicarotene.com/php/public-config.php` returns JSON with all four values filled in
4. Secrets stay locked: `https://digicarotene.com/php/config.php` returns **403** (or denied)
5. Submit a test enquiry / contact form and confirm the lead lands in CRM + Sheet backup

## First-time only: create `config.php`

Do this once on Hostinger (or again only if the file was deleted):

1. In File Manager open `public_html/php/`.
2. Create `config.php` from [`scripts/php/config.example.php`](../scripts/php/config.example.php).
3. Fill in these keys only:

| Key | Value |
| --- | --- |
| `supabase_url` | Supabase project URL (`https://<ref>.supabase.co`) |
| `supabase_publishable_key` | Supabase publishable key (`sb_publishable_…`) |
| `google_script_url` | Google Apps Script web app URL (ends in `/exec`) — Sheets backup |
| `forms_token` | `TOKEN` from `docs/forms/google-apps-script.js` |

All four reach the browser on purpose (via `public-config.php`), so they must be **public** values. Never put a `service_role` key or any other secret here. `config.php` is gitignored and is never inside `public/` or `out/`.

If the Supabase project ever changes, also update `connect-src` in `public/.htaccess`, rebuild, and redeploy.

## Security of this build setup

**Safe.** The post-build copy only places files that were already meant to be public on Hostinger:

| File in `out/` | Risk |
| --- | --- |
| `.htaccess` | Hardens the site (CSP, frame options, redirects). Not a secret. |
| `php/public-config.php` | Reads server `config.php` and returns only the four public form settings as JSON. |
| `php/.htaccess` | Blocks direct access to everything in `php/` except `public-config.php`. |

What the build **does not** do:

- It does **not** copy `config.php`
- It does **not** bake CRM / Sheets keys into the Next JS bundle
- It does **not** put a `service_role` or other private secret into `out/`

Threat to avoid: uploading a real `config.php` into the repo, into `public/`, or into `out/`. Keep that file only on Hostinger under `public_html/php/`.

## Forms → CRM

Every form and popup calls `submitLead` (`lib/forms/submit-lead.ts`). It loads the public config, then posts to the Supabase RPC `submit_website_lead`, which lives in the sm-app repo (migration `129_website_leads.sql`). The RPC validates every field and inserts one `leads` row with `source = website_form` and `source_detail` set to the form:

| Form | `source_detail` |
| --- | --- |
| `/contact` page | `website_contact_page` |
| Contact popup | `website_contact_popup` |
| Enquiry popup | `website_enquiry_popup` |
| `/growth-audit` page | `website_growth_audit_page` |
| Growth audit popup | `website_growth_audit_popup` |
| Web-quote hero form | `website_quote_form` |
| Web-quote popup | `website_quote_popup` |

Other answers (service, budget, message, UTMs, page) are saved as one note on the lead.

The lead also stores `source_url`, the page URL the form was filled on.

In parallel, the same submission is appended to the Google Sheet backup ([forms/SETUP.md](forms/SETUP.md)), one **Leads** tab, with the same two fields: `source` (= `source_detail`) and `page_url` (= `source_url`). The visitor sees thank-you when either copy is saved. A new form needs a new key in the RPC and check constraint (sm-app migration) first.

## Local dev

`bun run dev` cannot run PHP. Put these in `.env.local`: `NEXT_PUBLIC_DEV_SUPABASE_URL`, `NEXT_PUBLIC_DEV_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_DEV_GOOGLE_SCRIPT_URL` and `NEXT_PUBLIC_DEV_FORMS_TOK` (read only in development). A local submit writes a real lead in the production CRM and Sheet.
