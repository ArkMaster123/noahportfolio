import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Atkinson_Hyperlegible, Bangers } from "next/font/google"
import "./comic.css"

const bangers = Bangers({ weight: "400", subsets: ["latin"], variable: "--font-shout", display: "swap" })
const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-read",
  display: "swap",
})

const title = "Noah Santoni | Get better stuff from AI"
const description = "I'm Noah. I'm self-taught. Copy the 3 prompts I used to build a website with AI. Free, no sign-up."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noahsantoni.com"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
}

export const viewport: Viewport = { themeColor: "#CE322A" }

// A separate root layout: this page skips the portfolio's preloader, smooth scroll and styles.
export default function ComicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body className={`${bangers.variable} ${atkinson.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
