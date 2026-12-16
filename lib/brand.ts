import manifest from "@/brand.manifest.json"

/**
 * Typed access to `brand.manifest.json` — the single source of truth for
 * brand name, NAP, proof numbers, SEO defaults and theme. Import from here;
 * never hardcode these values in components or constants.
 */
export const BRAND_SOCIAL_LABELS = [
  "Instagram",
  "Facebook",
  "LinkedIn",
] as const
export type BrandSocialLabel = (typeof BRAND_SOCIAL_LABELS)[number]
export type BrandSocial = { label: BrandSocialLabel; href: string }

function isBrandSocial(
  social: (typeof manifest.socials)[number]
): social is BrandSocial {
  return (BRAND_SOCIAL_LABELS as readonly string[]).includes(social.label)
}

/** Fail the build early if the manifest names a social we have no icon for. */
function parseSocials(
  socials: typeof manifest.socials
): readonly BrandSocial[] {
  const invalid = socials.filter((social) => !isBrandSocial(social))
  if (invalid.length > 0) {
    throw new Error(
      `brand.manifest.json: unsupported social label(s): ${invalid.map((s) => s.label).join(", ")}`
    )
  }
  return socials.filter(isBrandSocial)
}

export const brand = {
  ...manifest,
  socials: parseSocials(manifest.socials),
} as const

export const SITE_URL = brand.url.replace(/\/$/, "")
export const ORG_ID = `${SITE_URL}/#organization`

/** `/path` → `https://digicarotene.com/path` */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

const { address } = brand

export const brandAddressLines = [
  `${address.building} — ${address.plot}, ${address.survey}`,
  `${address.street}, ${address.locality}`,
  `${address.city}, ${address.region} ${address.postalCode}`,
] as const

export const brandAddressOneLine = `${address.building} - ${address.plot}, ${address.survey}, ${address.street}, ${address.locality}, ${address.city}, ${address.region} ${address.postalCode}`

/** Shorter office line for UI address blocks (no survey number). */
export const brandAddressShort = `${address.building}, ${address.plot}, ${address.street}, ${address.locality}, ${address.city} ${address.postalCode}`

/** Shared Organization / ProfessionalService node for JSON-LD graphs. */
export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: brand.name,
    description: brand.description,
    url: `${SITE_URL}/`,
    logo: absoluteUrl(brand.logo.light),
    telephone: brand.contact.phone.e164,
    email: brand.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.building}, ${address.plot}, ${address.survey}, ${address.street}, ${address.locality}`,
      addressLocality: brand.address.city,
      addressRegion: brand.address.region,
      postalCode: brand.address.postalCode,
      addressCountry: brand.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: brand.geo.latitude,
      longitude: brand.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: brand.hours.days,
        opens: brand.hours.opens,
        closes: brand.hours.closes,
      },
    ],
    areaServed: brand.areaServed.map((name) => ({ "@type": "City", name })),
    sameAs: brand.socials.map((social) => social.href),
  }
}

/** Minimal publisher node for articles. */
export function buildPublisherJsonLd(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: brand.name,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: absoluteUrl(brand.logo.light) },
  }
}
