/** Public form settings, read at runtime so `out/` ships no keys or endpoints. */
export type PublicConfig = {
  supabaseUrl: string
  supabasePublishableKey: string
  /** Google Apps Script web app (Sheets backup). Empty = backup off. */
  sheetsUrl: string
  sheetsToken: string
}

/** Served by public/php/public-config.php from config.php on the server. */
const PUBLIC_CONFIG_PATH = "/php/public-config.php"

let cached: Promise<PublicConfig | null> | null = null

function readString(config: Record<string, unknown>, key: string): string {
  const value = config[key]
  return typeof value === "string" ? value.trim() : ""
}

function parseConfig(value: unknown): PublicConfig | null {
  if (!value || typeof value !== "object") return null
  const raw = value as Record<string, unknown>
  const config: PublicConfig = {
    supabaseUrl: readString(raw, "supabaseUrl"),
    supabasePublishableKey: readString(raw, "supabasePublishableKey"),
    sheetsUrl: readString(raw, "sheetsUrl"),
    sheetsToken: readString(raw, "sheetsToken"),
  }
  const hasCrm =
    config.supabaseUrl.startsWith("https://") &&
    config.supabasePublishableKey.length > 0
  const hasSheets = config.sheetsUrl.startsWith("https://")
  return hasCrm || hasSheets ? config : null
}

/** `next dev` cannot run PHP: read `.env.local` instead. Removed from production builds. */
function devConfig(): PublicConfig | null {
  if (process.env.NODE_ENV !== "development") return null
  return parseConfig({
    supabaseUrl: process.env.NEXT_PUBLIC_DEV_SUPABASE_URL,
    supabasePublishableKey:
      process.env.NEXT_PUBLIC_DEV_SUPABASE_PUBLISHABLE_KEY,
    sheetsUrl: process.env.NEXT_PUBLIC_DEV_GOOGLE_SCRIPT_URL,
    sheetsToken: process.env.NEXT_PUBLIC_DEV_FORMS_TOK,
  })
}

async function fetchConfig(): Promise<PublicConfig | null> {
  const dev = devConfig()
  if (dev) return dev
  try {
    const response = await fetch(PUBLIC_CONFIG_PATH, { cache: "no-store" })
    if (!response.ok) {
      console.error(`[forms] ${PUBLIC_CONFIG_PATH} returned ${response.status}`)
      return null
    }
    const config = parseConfig(await response.json())
    if (!config) console.error("[forms] config.php has no form settings")
    return config
  } catch (error) {
    console.error("[forms] could not load public config", error)
    return null
  }
}

/** Loads once per page; a failed load is retried on the next submit. */
export async function loadPublicConfig(): Promise<PublicConfig | null> {
  cached ??= fetchConfig()
  const config = await cached
  if (!config) cached = null
  return config
}
