import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Fraunces, Schibsted_Grotesk, Courier_Prime } from "next/font/google"
import DevEditor from "@/components/dev-editor"
import SmoothScroll from "@/components/smooth-scroll"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
})

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
})

const courier = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
})

const SITE_TITLE = "Noah Santoni · Supper Club"
const SITE_DESCRIPTION =
  "An evening with Noah Santoni: connector, cook and AI & growth speaker. Head of Growth at GroundCtrl, founder of Born & Brand. Book Noah to speak."
const OG_ALT =
  "An evening with Noah Santoni · Connector · Cook · AI & growth speaker, with a photo of Noah on the mic at a London AI event"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noahsantoni.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Noah Santoni",
    type: "website",
    images: [
      {
        url: "/og/supper-club.png",
        width: 1200,
        height: 630,
        alt: OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og/supper-club.png",
        width: 1200,
        height: 630,
        alt: OG_ALT,
      },
    ],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans antialiased ${fraunces.variable} ${schibsted.variable} ${courier.variable}`}
      >
        <DevEditor />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  )
}
