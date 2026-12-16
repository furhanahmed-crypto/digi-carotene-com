import type { Metadata } from "next"
import { brand } from "@/lib/brand"

/** Meta titles/descriptions — copy from Digi_Carotene_Website_Content_v2.pdf; brand defaults from brand.manifest.json. */
export const pageMetaBySlug = {
  "/": {
    title: brand.seo.defaultTitle,
    description: brand.seo.defaultDescription,
  },
  "/about": {
    title: "About Digi Carotene | Digital Marketing Company, Hyderabad",
    description:
      "Meet the Hyderabad team behind 300+ brands — strategists, creators and engineers growing businesses in India and abroad.",
  },
  "/about/team": {
    title: "Our Team | Strategists, Creators & Analysts",
    description:
      "Meet the Digi Carotene team: strategists, performance marketers, SEO and AEO specialists, designers, developers and on-ground crews in Hyderabad.",
  },
  "/about/founders-story": {
    title: "Founder's Story | How Digi Carotene Began",
    description:
      "How a Hyderabad founder built a data-led marketing agency trusted by 300+ clients over 7+ years, and why every campaign still starts with a number.",
  },
  "/about/clients": {
    title: "Our Clients in Hyderabad, India & Worldwide | Digi Carotene",
    description:
      "Salons, restaurants, hospitals, colleges and global companies trust Digi Carotene. See logos, stories and reviews.",
  },
  "/growth-audit": {
    title: "Free Growth Audit | Digi Carotene",
    description:
      "Get a free growth audit from Digi Carotene. We review your ads, funnel, website and social presence, then share the three fastest wins.",
  },
  "/contact": {
    title: "Contact Digi Carotene | Digital Marketing Agency Hyderabad",
    description:
      "Get a free proposal, call, WhatsApp or visit our Hyderabad office. International clients can book a call in their time zone.",
  },
  "/services/digital-marketing": {
    title: "Digital Marketing Services Hyderabad & Bangalore",
    description:
      "SEO, AEO, Google and Meta ads, social, content, web and email marketing from one data-led team. Built around leads and revenue. Free audit.",
  },
  "/services/digital-marketing/performance-marketing": {
    title: "Performance Marketing Agency Hyderabad, Bangalore",
    description:
      "Google Ads and Meta Ads managed around cost per lead and ROAS. Data-led performance marketing for brands in Hyderabad and Bangalore. Free ad audit.",
  },
  "/services/digital-marketing/growth-marketing": {
    title: "Growth Marketing Agency in Bangalore & Hyderabad",
    description:
      "Full-funnel growth marketing: experiments, CRO, retention and referral loops for startups and scaling brands in Bangalore, Hyderabad and beyond.",
  },
  "/services/digital-marketing/seo": {
    title: "SEO, AEO & GEO Company Hyderabad, Bangalore",
    description:
      "Rank on Google, win Maps and get recommended by ChatGPT, Gemini and Perplexity. Data-led SEO, AEO and GEO services in Hyderabad and Bangalore.",
  },
  "/services/digital-marketing/content": {
    title: "Content Marketing Agency in Hyderabad & Bangalore",
    description:
      "Articles, guides, videos and answer-ready content that ranks on Google, gets quoted by AI and turns readers into buyers. Hyderabad and Bangalore.",
  },
  "/services/digital-marketing/social": {
    title: "Social Media Marketing Agency Hyderabad, Bangalore",
    description:
      "Instagram, Facebook, LinkedIn and YouTube management with reels, community and paid social, measured in leads. Hyderabad and Bangalore.",
  },
  "/services/digital-marketing/graphic-design": {
    title: "Graphic Design Company Hyderabad, Bangalore",
    description:
      "Logos, brand identity, social creatives, ad designs, packaging and print, designed to perform. Graphic design services in Hyderabad and Bangalore.",
  },
  "/services/digital-marketing/web": {
    title: "Website Design Company Hyderabad, Bangalore",
    description:
      "Fast, mobile-first, SEO and AEO-ready websites and landing pages built to convert. Website design and development in Hyderabad and Bangalore.",
  },
  "/website-development-company-hyderabad": {
    title: "Website Development Company in Hyderabad | Digi Carotene",
    description:
      "Website development company in Hyderabad. Fast, mobile-first business websites, landing pages and e-commerce, live in as little as 7 days. Call Digi Carotene for a quote.",
  },
  "/services/digital-marketing/personal-branding": {
    title: "Personal Branding Agency Bangalore & Hyderabad",
    description:
      "LinkedIn, Instagram and PR-led personal branding for founders, doctors and leaders in Bangalore and Hyderabad. Become the name your industry trusts.",
  },
  "/services/digital-marketing/email": {
    title: "Email & WhatsApp Marketing Agency Hyderabad",
    description:
      "Automated email and WhatsApp journeys that win back customers, recover carts and drive repeat sales. Retention marketing for Hyderabad and Bangalore brands.",
  },
  "/services/digital-marketing/insta-shoot": {
    title: "Instagram Reels Shoot Hyderabad & Bangalore",
    description:
      "On-location reel and photo shoots made for Instagram, from script to final edit. Content production for brands in Hyderabad and Bangalore.",
  },
  "/services/offline-marketing": {
    title: "BTL Activation Agency Hyderabad & Bangalore",
    description:
      "Mall, society, campus and festival activations, theatre and metro branding, pop-ups and events, all tracked. BTL agency in Hyderabad and Bangalore.",
  },
  "/services/offline-marketing/mall-activations": {
    title: "Mall Activation Agency Hyderabad, Bangalore",
    description:
      "Kiosks, sampling and experiential booths in high-footfall malls across Hyderabad and Bangalore, with QR lead capture and post-event reports.",
  },
  "/services/offline-marketing/residential-activations": {
    title: "Society Activations Hyderabad & Bangalore",
    description:
      "Gated community and apartment activations reaching hundreds of households in one day. Stalls, sampling and events in Hyderabad and Bangalore societies.",
  },
  "/services/offline-marketing/theatre-marketing": {
    title: "Cinema Advertising Hyderabad & Bangalore",
    description:
      "On-screen cinema ads, lobby activations and multiplex branding in Hyderabad and Bangalore. Plan, produce and measure theatre campaigns with one team.",
  },
  "/services/offline-marketing/campus-activations": {
    title: "College Activation Agency Hyderabad & Bangalore",
    description:
      "College fest sponsorships, campus ambassador programmes and student activations in Hyderabad and Bangalore, connected to digital and measured.",
  },
  "/services/offline-marketing/corporate-events": {
    title: "Corporate Event Management Hyderabad, Bangalore",
    description:
      "Product launches, conferences, dealer meets and employee events planned end to end, with content and PR that outlast the day. Hyderabad and Bangalore.",
  },
  "/services/offline-marketing/festival-marketing": {
    title: "Festival Marketing Agency Hyderabad & Bangalore",
    description:
      "Sankranti, Bonalu, Bathukamma, Ugadi, Ganesh, Dasara and Diwali campaigns that blend culture, on-ground activations and digital. Hyderabad and Bangalore.",
  },
  "/services/offline-marketing/popup-stores": {
    title: "Pop-up Store Agency in Hyderabad & Bangalore",
    description:
      "Pop-up shops for D2C launches, market testing and festive sales. Location, design, build, staffing and tracking in Hyderabad and Bangalore.",
  },
  "/services/offline-marketing/influencer-campaigns": {
    title: "Influencer Marketing Agency Hyderabad, Bangalore",
    description:
      "Local creators matched to your audience, briefed well and measured with tracked links and codes. Influencer marketing for brands in Hyderabad and Bangalore.",
  },
  "/services/offline-marketing/metro-branding": {
    title: "Hyderabad Metro & Namma Metro Advertising",
    description:
      "Station branding, train wraps and digital screens on Hyderabad Metro and Bengaluru's Namma Metro. Planning, creative, media buying and tracking.",
  },
  "/services/pr": {
    title: "PR Agency in Hyderabad & Bangalore",
    description:
      "Media coverage, founder stories, crisis communication and online reputation management that also shape what Google and AI say about your brand.",
  },
  "/digital-marketing-agency-hyderabad": {
    title: "Best Digital Marketing Agency in Hyderabad",
    description:
      "Hyderabad's data-led digital marketing agency. 7+ years, 300+ clients. SEO, Google and Meta ads, social, web and BTL activations across the city.",
  },
  "/digital-marketing-agency-in-hyderabad": {
    title: "Digital Marketing Agency in Hyderabad | Digi Carotene",
    description:
      "Digital marketing agency in Hyderabad for Google ads, Meta ads, social media, SEO and WhatsApp marketing. 7+ years, 300+ brands. Call for a growth plan.",
  },
  "/digital-marketing-agency-bangalore": {
    title: "Digital Marketing Agency in Bangalore",
    description:
      "Data-led digital marketing for Bangalore startups, D2C, healthcare and local brands. SEO, AEO, performance ads, social, web and BTL activations.",
  },
  "/growth-scenarios": {
    title: "Marketing Growth Scenarios by Industry | Digi Carotene",
    description:
      "Benchmark-based growth scenarios for clinics, restaurants, salons, colleges and furniture brands: the strategy, the funnel and the numbers to expect.",
  },
  /** Alias — redirects to /growth-scenarios (Case Studies SEO PDF hub). */
  "/case-studies": {
    title: "Marketing Growth Scenarios by Industry | Digi Carotene",
    description:
      "Benchmark-based growth scenarios for clinics, restaurants, salons, colleges and furniture brands: the strategy, the funnel and the numbers to expect.",
  },
  "/blog": {
    title: "The Journal | SEO, AI Search & Growth Insights | Digi Carotene",
    description:
      "Our Journal: practical guides on SEO, AI search, ads, social and offline marketing for businesses in Hyderabad, Bangalore and beyond. Written by the Digi Carotene team.",
  },
  // --- v2 additions (Digi_Carotene_Website_Content_v2) ---
  "/services": {
    title: "Digital Marketing Services in Hyderabad | Digi Carotene",
    description:
      "Digital marketing, SEO and AI search, offline activations and PR from one Hyderabad team. Compare packages and get a free growth audit.",
  },
  "/global": {
    title: "Offshore Digital Marketing Agency in India | Digi Carotene",
    description:
      "A senior marketing team in Hyderabad for brands in the USA, UAE, UK and APAC. Time-zone friendly, fixed scope.",
  },
  "/industries": {
    title: "Digital Marketing by Industry | Digi Carotene",
    description:
      "Strategies built for healthcare, restaurants, salons, education, real estate, D2C and B2B brands. Talk to an industry specialist.",
  },
  "/industries/healthcare": {
    title: "Healthcare Marketing Agency in Hyderabad | Digi Carotene",
    description:
      "Patient acquisition ads, local SEO, reviews and doctor branding for clinics and hospitals in Hyderabad. Get a free growth audit.",
  },
  "/industries/restaurants": {
    title: "Restaurant & QSR Marketing Agency Hyderabad",
    description:
      "Food shoots, reels, Maps visibility and footfall campaigns for restaurants and QSR brands in Hyderabad. Get a free growth audit.",
  },
  "/industries/salons": {
    title: "Salon & Beauty Marketing Agency in Hyderabad",
    description:
      "Before-after reels, WhatsApp bookings, offers and reviews for salons and beauty brands in Hyderabad. Get a free growth audit.",
  },
  "/industries/education": {
    title: "Education Marketing Agency | Admissions Campaigns",
    description:
      "Admissions funnels, campus activations and program pages that rank, for colleges and institutes. Get a free growth audit.",
  },
  "/industries/real-estate-furniture": {
    title: "Real Estate & Furniture Marketing in Hyderabad",
    description:
      "Showroom footfall ads, product shoots and lead qualification for real estate and furniture brands in Hyderabad.",
  },
  "/industries/d2c-retail": {
    title: "D2C, Food & Retail Brand Marketing | Digi Carotene",
    description:
      "Brand positioning, e-commerce ads, shoots, pop-ups and marketplaces for D2C, food and retail brands. Get a free growth audit.",
  },
  "/industries/b2b-technology": {
    title: "B2B & Technology Marketing Agency | Digi Carotene",
    description:
      "LinkedIn marketing, account-based content, sales decks and GEO for Indian and global B2B and technology companies.",
  },
  "/services/digital-marketing/whatsapp-marketing": {
    title: "WhatsApp Business API & Marketing in Hyderabad",
    description:
      "Official WhatsApp Business API setup, click-to-WhatsApp ads, bookings, reminders and CRM integrations. Free growth audit.",
  },
  "/services/digital-marketing/orm": {
    title: "Online Reputation Management in Hyderabad | ORM",
    description:
      "Google review growth, monitoring, negative review handling and crisis response for brands, doctors and hospitals in Hyderabad.",
  },
} as const

export type PageSlug = keyof typeof pageMetaBySlug

export function metadataFor(slug: PageSlug): Metadata {
  const meta = pageMetaBySlug[slug]
  // PDF titles are complete — use absolute so the root template does not double-suffix.
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: slug === "/" ? "/" : slug },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: slug === "/" ? "/" : slug,
    },
  }
}
