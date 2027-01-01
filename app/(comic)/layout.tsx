import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Atkinson_Hyperlegible, Bangers } from "next/font/google"
import Footer from "@/components/comic/footer"
import Menu from "@/components/comic/menu"
import "./comic.css"

const bangers = Bangers({ weight: "400", subsets: ["latin"], variable: "--font-shout", display: "swap" })
const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-read",
  display: "swap",
})

const title = "Noah Santoni | Get better stuff from AI"
const description = "I'm Noah. 100+ AI builds in 2 years. Take 3 free skills, or 30 free minutes when you're stuck. No sign-up."
const shareImage = {
  url: "/comic/share.jpg",
  width: 1200,
  height: 630,
  alt: "Stop getting boring stuff from AI. Comic Noah, arms folded, next to a bored robot",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noahsantoni.com"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
}

export const viewport: Viewport = { themeColor: "#CE322A" }

// A separate root layout: this page skips the portfolio's preloader, smooth scroll and styles.
export default function ComicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body className={`${bangers.variable} ${atkinson.variable}`}>
        <Menu />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
