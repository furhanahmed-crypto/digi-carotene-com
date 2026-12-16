import { siteContact } from "@/constants/site/contact"
import { brand } from "@/lib/brand"

/**
 * Paid-traffic landing page — /website-development-hyderabad.
 * Content source: website-development-hyderabad.html (Dec 2026 brief).
 */
export const WEB_QUOTE_HYD_PATH = "/website-development-hyderabad" as const

/** Auto-open delay for the quote popup. */
export const WEB_QUOTE_POPUP_DELAY_MS = 5000

/** sessionStorage key — set once the popup is dismissed or a quote is sent. */
export const WEB_QUOTE_POPUP_SEEN_KEY = "dc:web-quote-hyd:popup-seen"

export const WEB_QUOTE_SERVICE_NAME = "Website Development"

export const webQuoteWhatsappHref = `${siteContact.whatsappHref}?text=${encodeURIComponent(
  `Hi ${brand.name}, I'd like a quote for a website.`
)}`

export const webQuoteHydMeta = {
  title: `Website Development in Hyderabad | Free Quote | ${brand.name}`,
  description:
    "Custom-built or WordPress websites in Hyderabad, made by a performance marketing team. Fast on mobile, WhatsApp and call buttons, SEO basics and lead tracking. Live in 7 days.",
  ogDescription:
    "Websites that bring your business enquiries, not just compliments. Custom-built or WordPress, live in as little as 7 days.",
} as const

export const webQuoteNeeds = [
  "Business Website",
  "E-commerce Store",
  "Website Redesign",
  "Landing Page for Ads",
  "Not Sure Yet",
] as const

export type WebQuoteNeed = (typeof webQuoteNeeds)[number]

export const webQuoteHero = {
  eyebrow: "Website development company in Hyderabad",
  titleLead: "Websites that bring your business",
  titleAccent: "enquiries,",
  titleTail: "not just compliments.",
  body: "Custom-built or WordPress websites, made by a performance marketing team. Fast on mobile, with WhatsApp and call buttons, SEO basics and lead tracking set up from day one. Live in as little as 7 days.",
  offerLabel: "Year-end offer · book before 31 December",
  offerBody:
    "Free domain + 1 year hosting + Google Business Profile setup with every website.",
  stats: [
    { value: brand.proof.years, label: "years in business" },
    { value: brand.proof.brands, label: "brands grown" },
    { value: "7 days", label: "to go live" },
  ],
} as const

export const webQuoteForm = {
  title: "Get a free website quote",
  body: `Reply within 30 minutes, ${siteContact.hoursShort.replace(" IST", "")}.`,
  submitLabel: "Get my free quote",
} as const

export const webQuotePopup = {
  badge: "Website live in 7 days",
  titleLead: "Get a",
  titleAccent: "free quote",
  titleTail: "for your website",
  body: "Share your details and we'll call you back within 30 minutes.",
  proof: `${brand.proof.years} years · ${brand.proof.brands} brands grown`,
} as const

export const webQuoteWhy = {
  eyebrow: "Why Digi Carotene",
  title: "Built by marketers, so it's built to sell.",
  body: `Most agencies hand over a pretty site and disappear. We run ads for ${brand.proof.brands} brands, so we know what a page needs to turn a visitor into a phone call.`,
  items: [
    {
      icon: "lead",
      title: "Made for enquiries",
      body: "WhatsApp, call and quote buttons on every page, plus forms that land straight in your phone.",
    },
    {
      icon: "fast",
      title: "Fast on any phone",
      body: "Most of your customers will visit on mobile. We build light pages that load quickly on 4G.",
    },
    {
      icon: "seo",
      title: "Google-ready",
      body: "Clean structure, page titles, local SEO basics and Google Business Profile linked from day one.",
    },
    {
      icon: "tracking",
      title: "Tracking built in",
      body: "Google Analytics and conversion tracking set up, so you can see which visits became leads.",
    },
  ],
} as const

export type WebQuoteWhyIcon = (typeof webQuoteWhy.items)[number]["icon"]

export const webQuotePlatforms = {
  eyebrow: "Platforms",
  title: "Custom-built or WordPress. We build what fits.",
  body: "We don't push one platform. On the first call we look at what your business needs and recommend the right build.",
  items: [
    {
      title: "Custom-built website",
      body: "Hand-coded from scratch for your brand.",
      points: [
        "Unique design, nothing template-like",
        "Very fast loading and light on hosting",
        "Special features: bookings, calculators, portals, integrations",
      ],
    },
    {
      title: "WordPress website",
      body: "The world's most popular website platform.",
      points: [
        "Edit text, images and blogs yourself",
        "Easy to add pages as you grow",
        "WooCommerce for online stores",
      ],
    },
  ],
} as const

export type WebQuoteProject = {
  id: string
  name: string
  domain: string
  href?: string
  stack: string
  body: string
  image: string
}

export const webQuoteWork = {
  eyebrow: "Our work",
  title: "Websites we've built",
  body: "From online stores with custom product builders to clinic, hotel and salon sites built for bookings. Tap any project to see it live.",
  projects: [
    {
      id: "valence-asta-sports",
      name: "Valence Asta Sports",
      domain: "vascricket.com",
      href: "https://www.vascricket.com/",
      stack: "WordPress + custom build",
      body: "E-commerce store for handcrafted cricket bats, with a step-by-step custom bat builder, Razorpay payments and service bookings.",
      image: "/assets/work/valence-asta-sports.webp",
    },
    {
      id: "hotel-saptagiri",
      name: "Hotel Saptagiri",
      domain: "hotelsaptagiri.in",
      href: "https://hotelsaptagiri.in/",
      stack: "Hospitality website",
      body: "Hotel website for a St. Mary's Road landmark, with rooms, dining, banquets and direct reservation enquiries.",
      image: "/assets/work/hotel-saptagiri.webp",
    },
    {
      id: "eat-rrite",
      name: "Eat Rrite",
      domain: "eatrrite.com",
      href: "https://eatrrite.com/",
      stack: "Health & wellness",
      body: "Nutrition coaching website with programmes, pricing and appointment booking, built to turn visits into consultations.",
      image: "/assets/work/eat-rrite.webp",
    },
    {
      id: "cr-rao-aimscs",
      name: "C.R. Rao AIMSCS",
      domain: "crraoaimscs.res.in",
      href: "https://crraoaimscs.res.in/btech/",
      stack: "Education website",
      body: "Institute website for a BTech programme on the University of Hyderabad campus, with courses, admissions and faculty pages.",
      image: "/assets/work/cr-rao-aimscs.webp",
    },
    {
      id: "skin-origins",
      name: "Skin Origins",
      domain: "skinoriginsclinic.com",
      href: "https://skinoriginsclinic.com/",
      stack: "Clinic website",
      body: "Dermatology and aesthetics clinic website with treatments, doctor profile, blog and Book Now, WhatsApp and call buttons for appointments.",
      image: "/assets/work/skin-origins.webp",
    },
    {
      id: "essentia-salon",
      name: "Essentia The Salon Lounge",
      domain: "essentia-salon.vercel.app",
      href: "https://essentia-salon.vercel.app/",
      stack: "Salon website",
      body: "Premium unisex salon website for Attapur, Hyderabad, with hair, skin and grooming services, packages and WhatsApp enquiries.",
      image: "/assets/work/essentia-salon.webp",
    },
  ] satisfies readonly WebQuoteProject[],
} as const

export type WebQuotePlan = {
  id: string
  name: string
  audience: string
  price: string
  fromPrice?: boolean
  highlighted?: boolean
  features: readonly string[]
  need: WebQuoteNeed
}

export const webQuotePlans = {
  eyebrow: "Packages",
  title: "Simple packages. No hidden costs.",
  body: "Every package includes mobile-first design, WhatsApp and call buttons, SSL and basic on-page SEO. GST extra.",
  customNote:
    "Need something bigger, like a web app, customer portal or custom booking system?",
  customCta: "Tell us what you need and we'll quote within 24 hours.",
  items: [
    {
      id: "starter",
      name: "Starter",
      audience: "For new businesses that need to look credible online",
      price: "₹14,999",
      need: "Business Website",
      features: [
        "Up to 5 pages",
        "Custom-built or WordPress, your choice",
        "WhatsApp, call & enquiry form",
        "Basic on-page SEO",
        "Live in 7 days",
      ],
    },
    {
      id: "business",
      name: "Business",
      audience: "For businesses that want a steady flow of leads",
      price: "₹29,999",
      highlighted: true,
      need: "Business Website",
      features: [
        "Up to 12 pages + blog",
        "Everything in Starter",
        "Google Business Profile setup",
        "Google Analytics + lead tracking",
        "Speed optimisation",
        "3 months free support",
      ],
    },
    {
      id: "ecommerce",
      name: "E-commerce",
      audience: "For brands selling products or bookings online",
      price: "₹49,999",
      fromPrice: true,
      need: "E-commerce Store",
      features: [
        "Online store or booking system",
        "Payment gateway (UPI, cards)",
        "Up to 50 products added",
        "Order & enquiry notifications",
        "First-month ads setup guidance",
      ],
    },
  ] satisfies readonly WebQuotePlan[],
} as const

export const webQuoteIndustries = {
  eyebrow: "Industries",
  title: "Websites for the businesses we already grow.",
  body: "We know what your customers search for and what makes them call, because we run marketing for businesses like yours every day.",
  items: [
    {
      title: "Restaurants & cafés",
      body: "Menu, online orders, table bookings",
    },
    {
      title: "Salons & spas",
      body: "Services, price list, appointment booking",
    },
    {
      title: "Clinics & hospitals",
      body: "Doctor profiles, treatments, appointment calls",
    },
    { title: "Schools & colleges", body: "Courses, admissions enquiry forms" },
    { title: "Retail & furniture", body: "Product catalogue, showroom visits" },
    { title: "Services & B2B", body: "Company profile, portfolio, lead forms" },
  ],
} as const

export const webQuoteResults = {
  eyebrow: "Results",
  title: "A website is the start. Results are the point.",
  body: "When you're ready to bring traffic to your new site, the same team runs your Google, Meta and WhatsApp marketing. Some recent outcomes:",
  items: [
    {
      value: "5x",
      title: "Salons",
      body: "Ad-sourced bookings grew from 58 to 296 a month, with cost per booking down 80%.",
    },
    {
      value: "66%",
      title: "Healthcare",
      body: "Lower cost per appointment, from ₹1,700 to under ₹600 in 90 days.",
    },
    {
      value: "8.5x",
      title: "Restaurants",
      body: "Return on ad spend, with repeat customers up from 18% to 27% in 90 days.",
    },
  ],
} as const

export const webQuoteSteps = {
  eyebrow: "Process",
  title: "From first call to live website in 7 days.",
  body: "One team, one timeline, and you see the design before a single page is built.",
  items: [
    {
      label: "Day 1",
      title: "Discovery call",
      body: "We understand your business, customers and what the site must achieve.",
    },
    {
      label: "Day 2–3",
      title: "Design",
      body: "You see your homepage design and give feedback before we build.",
    },
    {
      label: "Day 4–6",
      title: "Build",
      body: "We build all pages, connect WhatsApp, forms, Google Analytics and SEO basics.",
    },
    {
      label: "Day 7",
      title: "Go live",
      body: "Final review, launch on your domain, and a walkthrough of how to update it.",
    },
  ],
} as const

export const webQuoteFaqs = [
  {
    question: "How much does a website cost in Hyderabad?",
    answer:
      "Our business websites, custom-built or WordPress, start at ₹14,999 for up to 5 pages. Most businesses choose the ₹29,999 Business package, which adds Google Business Profile setup and lead tracking. E-commerce sites start at ₹49,999. GST is extra.",
  },
  {
    question: "How long will it take?",
    answer:
      "Starter and Business websites usually go live in 7 working days once we have your content (logo, photos, service details). E-commerce sites take 2–3 weeks depending on products.",
  },
  {
    question: "Do I need to provide the content?",
    answer:
      "Send us what you have. Our team writes the page copy and can arrange a professional photo shoot at extra cost if you need fresh images.",
  },
  {
    question: "Custom website or WordPress, which is better for me?",
    answer:
      "Both work well. WordPress suits businesses that want to edit text, images and blogs themselves. A custom-built site suits businesses that need a unique design, top speed or special features like bookings, calculators or portals. We recommend the right one on the discovery call, and the package price covers either.",
  },
  {
    question: "Will I be able to update the website myself?",
    answer:
      "Yes. On WordPress you can change text, images and prices yourself, and we show you how. On custom-built sites we make the updates for you, or set up a simple editor for the sections you change often. Monthly maintenance is available too.",
  },
  {
    question: "What is included in the year-end offer?",
    answer:
      "Book before 31 December and get a free domain, 1 year of hosting and Google Business Profile setup with any package.",
  },
  {
    question: "How do I pay?",
    answer:
      "50% advance to start the project, and the remaining 50% when the website goes live.",
  },
] as const

export const webQuoteClosing = {
  eyebrow: "Get started",
  title: "Let's get your business a website that works as hard as you do.",
  body: "Free domain + 1 year hosting + Google Business Profile setup if you book before 31 December.",
} as const
