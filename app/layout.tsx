import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Roboto, Libre_Baskerville, Alex_Brush, Oswald, Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google"
import DevEditor from "@/components/dev-editor"
import SmoothScroll from "@/components/smooth-scroll"
import Preloader from "@/components/preloader"
import "./globals.css"

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
})

const alexBrush = Alex_Brush({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-alex-brush",
  display: "swap",
})

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  display: "swap",
})

const oswald = Oswald({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
})

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
})

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-intertight",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Noah Santoni - AI Innovation & Growth Leader",
  description:
    "Head of Growth @ GroundCtrl | Founder @ Born & Brand | Transforming businesses with AI, MVPs, and strategic growth solutions.",
  openGraph: {
    title: "Noah Santoni - AI Innovation & Growth Leader",
    description:
      "Head of Growth @ GroundCtrl | Founder @ Born & Brand | Transforming businesses with AI, MVPs, and strategic growth solutions.",
    type: "website",
    images: [
      {
        url: "/spacesuit/visor-off.png",
        width: 1024,
        height: 1024,
        alt: "Noah Santoni - Cracked Noah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah Santoni - AI Innovation & Growth Leader",
    description:
      "Head of Growth @ GroundCtrl | Founder @ Born & Brand | Transforming businesses with AI, MVPs, and strategic growth solutions.",
    images: ["/spacesuit/visor-off.png"],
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
        className={`font-sans antialiased ${roboto.variable} ${libreBaskerville.variable} ${alexBrush.variable} ${oswald.variable} ${instrument.variable} ${interTight.variable} ${jetbrains.variable}`}
      >
        <DevEditor />
        <Preloader />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  )
}
