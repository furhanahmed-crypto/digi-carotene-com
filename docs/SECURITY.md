# SECURITY — Digi Carotene

## Context

Public marketing site. No user accounts in current scope.

## Threats

- XSS via forms / unsanitized HTML
- Open redirects from unvalidated URLs
- Secret leakage in git
- Supply-chain dependency risk
- Business trust damage from fabricated social proof (policy constraint)
- Hosted-file malware / AdClick-Injector (historical Google Ads flag for `skillboxultra.live`)

## Hosting headers (static export → Hostinger)

`public/.htaccess` ships with the `out/` deploy and sets:

- `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- `Content-Security-Policy` allowlisting `'self'` + Featurable (`api.featurable.com`) + Google Maps embed + Apps Script form endpoints; `object-src 'none'`

If a new third-party script/widget is added, update the CSP connect/script/frame sources in that file before deploy.

## Dec 2026 — Google Ads / skillboxultra.live

Google Ads reported `skillboxultra.live` on `/blog/` and `/?search…`. That domain is AdClick-Injector malware infra, not a Digi Carotene property.

Verification (2026-12-16):

- Repo: no `skillboxultra` / `.live` malware strings (source, content, public, git history)
- Live HTML + Next chunks (AdsBot UA): clean on `/`, `/blog/`, `/?search=`, `/?s=`
- Old WordPress paths (`/wp-content/`, `/xmlrpc.php`, etc.): 404
- Sucuri SiteCheck homepage: no malware/blacklist; Google Safe Browsing status clear for `digicarotene.com`

Nothing to delete in this codebase. Ads re-approval is an appeal after redeploying hardened `out/` (with updated `.htaccess`). Also confirm Hostinger File Manager has no leftover PHP/JS outside the static export, rotate hosting passwords, and request a Search Console security review if anything still appears.

## Agent must never

1. Commit `.env`, API keys, tokens, private keys, or credentials
2. Hardcode third-party secrets in source
3. Introduce auth bypasses or insecure “dev backdoors”
4. Fetch/store competitor proprietary assets without clearance
5. Weaken security headers if/when added

## Required practices

1. External links with `target="_blank"` use `rel="noopener noreferrer"`
2. Validate/sanitize any future server form handlers
3. Prefer Next metadata APIs over raw string HTML injection
4. Keep WhatsApp / contact URLs in constants — review before shipping production numbers
5. Follow honesty rules in `docs/RULES.md` (fake reviews are a trust vulnerability)

## Secrets

Marketing homepage needs none today. Future integrations must use environment variables and document required keys — never paste secrets into docs or commits.

Public (non-secret) env for live reviews: `NEXT_PUBLIC_FEATURABLE_WIDGET_ID` — Featurable widget ID only; never put Google Places API keys in `NEXT_PUBLIC_*`. Documented in `.env.example`.
