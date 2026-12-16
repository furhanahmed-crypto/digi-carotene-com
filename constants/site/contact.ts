/**
 * Public NAP + socials — derived from `brand.manifest.json` (edit there, not here).
 */
import {
  brand,
  brandAddressLines,
  brandAddressOneLine,
  brandAddressShort,
} from "@/lib/brand"

const { contact, address, hours, maps } = brand

export const siteContact = {
  email: contact.email,
  emailHref: `mailto:${contact.email}`,

  /** Primary voice line shown in header/footer/contact. */
  phoneDisplay: contact.phone.display,
  phoneE164: contact.phone.e164,
  phoneHref: `tel:${contact.phone.e164}`,

  /** WhatsApp line (differs from the primary voice line). */
  whatsappE164: contact.whatsapp.e164,
  whatsappDisplay: contact.whatsapp.display,
  whatsappHref: `https://wa.me/${contact.whatsapp.e164}`,

  building: address.building,
  addressLines: brandAddressLines,
  addressOneLine: brandAddressOneLine,
  /** Office line for landing-page address blocks. */
  addressShort: brandAddressShort,
  /** Digi Carotene Google Business Profile — not the coworking building listing. */
  mapsHref: maps.profileHref,
  /** Google Maps embed — use on Contact (and anywhere else that needs a map). */
  mapsEmbedSrc: maps.embedSrc,

  hours: hours.display,
  hoursShort: hours.short,

  socials: brand.socials,
} as const
