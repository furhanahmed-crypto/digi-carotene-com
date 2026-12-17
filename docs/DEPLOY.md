# Deploy

The site is hosted on Digi Carotene's Hostinger account (Apache, hPanel). Releases are manual: build on your machine, then upload. There is no CI.

## Every release

### 1. Build

```bash
bun run typecheck && bun run lint && bun run build
```

`bun run build` writes the site to `out/`, then `scripts/copy-hostinger-assets.mjs` adds `.htaccess` and `php/`. Check that `out/` contains:

- `index.html` and `_next/`
- `.htaccess` (a hidden file)
- `php/public-config.php` and `php/.htaccess`
- **no** `php/config.php`

### 2. Upload

1. In Hostinger hPanel, open **digicarotene.com → Files → File Manager → `public_html/`**.
2. Turn on **Show hidden files**.
3. Upload the **contents** of `out/`, not the folder itself, and overwrite existing files. To use a zip, zip the contents, extract it in `public_html/`, then delete the zip.

> **Keep `public_html/php/config.php`.** It exists only on the server, and the forms stop working without it. If the `php/` folder gets replaced, restore the file immediately.

### 3. Check the live site

1. The homepage and one deep page load.
2. `https://digicarotene.com/php/public-config.php` returns JSON with all four values filled in.
3. `https://digicarotene.com/php/config.php` returns **403**.
4. A test form lands in the CRM and the Sheet.

## First time only: `config.php`

In `public_html/php/`, create `config.php` from [`scripts/php/config.example.php`](../scripts/php/config.example.php):

| Key | Value |
| --- | --- |
| `supabase_url` | Supabase project URL |
| `supabase_publishable_key` | Supabase publishable key (`sb_publishable_…`) |
| `google_script_url` | Apps Script web app URL, ending in `/exec` |
| `forms_token` | `TOKEN` from `docs/forms/google-apps-script.js` |

The browser receives all four, so use public values only. Never add a `service_role` key. Changing a value needs no rebuild.

If the Supabase project changes, also update `connect-src` in `public/.htaccess`, then rebuild and upload.
