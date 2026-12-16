/**
 * Google Business Profile links for Digi Carotene reviews.
 * Live review content loads via Featurable (`NEXT_PUBLIC_FEATURABLE_WIDGET_ID`).
 */
import { brand } from "@/lib/brand"

export const googlePlaceId = brand.google.placeId

/** Maps search / profile discovery. */
export const googleReviewsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${brand.name} ${brand.address.locality} ${brand.address.city}`)}`

/** Direct “Write a review” deep link. */
export const googleWriteReviewHref = `https://search.google.com/local/writereview?placeid=${googlePlaceId}`

/** CID profile link used by the old WordPress reviews widget. */
export const googleMapsProfileHref = `https://maps.google.com/?cid=${brand.google.cid}`
