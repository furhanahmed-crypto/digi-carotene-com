import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter, Fraunces } from "next/font/google"
import Script from "next/script"

import "./globals.css"
import { Header } from "@/components/home/Header"
import { Footer } from "@/components/shared/Footer"
import { BackToTop } from "@/components/shared/back-to-top"
import { FloatingContactActions } from "@/components/shared/floating-contact-actions"
import { ContactPopupProvider } from "@/components/contact-popup/contact-popup-provider"
import { EnquiryProvider } from "@/components/enquiry/enquiry-provider"
import { GrowthAuditProvider } from "@/components/growth-audit/growth-audit-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScrollProvider } from "@/components/shared/smooth-scroll-provider"
import { cn } from "@/lib/utils"
import { brand, SITE_URL } from "@/lib/brand"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: brand.seo.defaultTitle,
    template: brand.seo.titleTemplate,
  },
  description: brand.seo.defaultDescription,
  applicationName: brand.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: brand.seo.locale,
    url: SITE_URL,
    siteName: brand.name,
    title: brand.seo.defaultTitle,
    description: brand.seo.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.defaultTitle,
    description: brand.seo.twitterDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: `${brand.favicon.light}?v=${brand.favicon.version}`,
        type: "image/png",
        sizes: "512x512",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: `${brand.favicon.dark}?v=${brand.favicon.version}`,
        type: "image/png",
        sizes: "512x512",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: `${brand.favicon.apple}?v=${brand.favicon.version}`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
}

/** Static export cannot read cookies — default light; client ThemeProvider syncs. */
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: brand.theme.paper,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(
        "antialiased",
        "font-sans",
        inter.variable,
        fraunces.variable,
        fontMono.variable,
        "light"
      )}
      style={{ colorScheme: "light" }}
    >
      <body>
        <Script
          id="motion-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-motion","on")}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;visibility:visible!important}`}</style>
        </noscript>
        <ThemeProvider defaultTheme="light" initialTheme="light">
          <SmoothScrollProvider>
            <EnquiryProvider>
              <GrowthAuditProvider>
                <ContactPopupProvider>
                  <Header />
                  {children}
                  <Footer />
                  <BackToTop />
                  <FloatingContactActions />
                </ContactPopupProvider>
              </GrowthAuditProvider>
            </EnquiryProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
