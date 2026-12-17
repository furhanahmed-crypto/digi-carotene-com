/**
 * Next static export skips dotfiles (.htaccess) and can miss the Hostinger
 * PHP helpers. Run after `next build` so `out/` is upload-ready as one folder.
 *
 * Copies:
 *   public/.htaccess          → out/.htaccess
 *   public/php/*              → out/php/  (public-config.php + .htaccess)
 *
 * Never copies config.php — that stays on the server only (see docs/DEPLOY.md).
 */
import { cpSync, existsSync, mkdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outDir = path.join(root, "out")
const publicDir = path.join(root, "public")

if (!existsSync(outDir)) {
  console.error("copy-hostinger-assets: out/ missing — run next build first")
  process.exit(1)
}

const rootHtaccess = path.join(publicDir, ".htaccess")
if (!existsSync(rootHtaccess)) {
  console.error("copy-hostinger-assets: public/.htaccess missing")
  process.exit(1)
}
cpSync(rootHtaccess, path.join(outDir, ".htaccess"))

const phpSrc = path.join(publicDir, "php")
const phpDest = path.join(outDir, "php")
if (!existsSync(phpSrc)) {
  console.error("copy-hostinger-assets: public/php/ missing")
  process.exit(1)
}
mkdirSync(phpDest, { recursive: true })
cpSync(phpSrc, phpDest, { recursive: true })

console.log("copy-hostinger-assets: wrote out/.htaccess and out/php/")
