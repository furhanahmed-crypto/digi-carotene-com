/**
 * Single source of truth for brand values. Plain data: no logic, no secrets.
 * Code reads it through `lib/brand.ts`. Unknown values are "TBD".
 *
 * `app/globals.css` mirrors `theme` (CSS cannot import this file), and
 * `app/layout.tsx` loads the fonts. Change them together.
 */
export const BRAND = {
  name: "Digi Carotene",
  tagline: "Performance & growth marketing agency, Hyderabad",
  description:
    "Hyderabad-based performance and growth marketing agency. Ads, SEO and AI search, social media, websites, WhatsApp marketing and BTL activations, reported in leads and revenue.",
  audience: "TBD",
  url: "https://digicarotene.com",
  logo: { light: "/logo/dc-logo-light.png", dark: "/logo/dc-logo-dark.png" },
  favicon: {
    light: "/favicon/icon-light.png",
    dark: "/favicon/icon-dark.png",
    apple: "/favicon/apple-touch-icon.png",
    version: "4",
  },
  contact: {
    email: "info@digicarotene.com",
    phone: { display: "+91 99598 20874", e164: "+919959820874" },
    whatsapp: { display: "+91 93986 82206", e164: "919398682206" },
  },
  address: {
    building: "Dwaraka Pride",
    plot: "Plot No. 4/1",
    survey: "Survey No. 64",
    street: "Huda Techno Enclave, HITEC City",
    locality: "Madhapur",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500081",
    country: "IN",
  },
  geo: { latitude: 17.4449101, longitude: 78.382879 },
  maps: {
    profileHref: "https://share.google/nmSJjJjoPSikYV7GL",
    embedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.309174641516!2d78.38287897526712!3d17.44491008345213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91e182b67081%3A0x5a8c3fca53ad932b!2sDwaraka%20Pride%20-The%20Headquarters%20Coworking%20Space%20in%20Hyderabad!5e0!3m2!1sen!2sin!4v1791448635356!5m2!1sen!2sin",
  },
  google: {
    placeId: "ChIJ8f2i9ySVyzsRoslWhqhFFz4",
    cid: "4474121344926534050",
  },
  hours: {
    display: "Monday to Saturday, 10 am to 7 pm",
    short: "Mon–Sat, 10am–7pm IST",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
  areaServed: ["Hyderabad", "Secunderabad", "Bangalore"],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/digicarotene/" },
    { label: "Facebook", href: "https://www.facebook.com/digicarotene/" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/digicarotene/",
    },
  ],
  proof: { years: "7+", brands: "300+" },
  seo: {
    locale: "en_IN",
    defaultTitle: "Digital Marketing Agency in Hyderabad | Digi Carotene",
    titleTemplate: "%s | Digi Carotene",
    defaultDescription:
      "SEO, AI search (GEO/AEO), ads, social media, websites and BTL activations for 300+ brands in Hyderabad and worldwide. Get a free audit.",
    ogDescription:
      "SEO, AI search (GEO/AEO), ads, social media, websites and BTL activations for 300+ brands in Hyderabad and worldwide.",
    twitterDescription:
      "Performance and growth marketing for Hyderabad and global brands — reported in leads and revenue.",
  },
  theme: {
    brandYellow: "#F5C400",
    ink: "#111111",
    paper: "#FAFAF8",
    cream: "#F3EFE6",
    fonts: { display: "Fraunces", body: "Inter" },
  },
  voice: {
    is: [
      "confident",
      "plain-spoken",
      "business-focused",
      "measured in leads and revenue",
    ],
    avoid: [
      "buzzwords",
      "invented proof",
      '"take your business to the next level"',
      '"360-degree agency"',
    ],
  },
} as const
