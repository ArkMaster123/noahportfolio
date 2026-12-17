"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Sparkles, ArrowUpRight } from "lucide-react"

const items = [
  { label: "Speaking", href: "/speaking" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8 md:px-14">
          <a href="#top" className="font-[family-name:var(--font-instrument)] text-2xl italic leading-none md:text-3xl">
            Noah Santoni
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {items.slice(0, 5).map((i) => (
              <Link key={i.label} href={i.href} className="mono group relative py-1">
                {i.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/2025-wrapped" className="mono hidden items-center gap-2 rounded-full border border-current px-4 py-2.5 md:inline-flex">
              <Sparkles className="h-3.5 w-3.5" />
              2025 Wrapped
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="mono rounded-full bg-white px-5 py-2.5 text-black"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-flame px-5 pb-10 pt-28 text-ink transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] sm:px-8 md:px-14 ${
          open ? "[clip-path:circle(150%_at_100%_0%)]" : "[clip-path:circle(0%_at_100%_0%)]"
        }`}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {items.map((i, n) => (
            <li key={i.label} className="overflow-hidden">
              <Link
                href={i.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${300 + n * 70}ms` : "0ms" }}
                className={`group flex items-baseline gap-5 font-[family-name:var(--font-instrument)] text-[clamp(3rem,10vw,8rem)] italic leading-[1] transition-transform duration-700 ease-out hover:translate-x-4 ${
                  open ? "translate-y-0" : "translate-y-full"
                }`}
              >
                <span className="mono not-italic font-[family-name:var(--font-jetbrains)]">0{n + 1}</span>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mono flex flex-wrap gap-x-8 gap-y-3">
          <a href="https://www.linkedin.com/in/noahsantoni/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href="https://bornandbrand.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
            Born & Brand <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link href="/2025-wrapped" onClick={() => setOpen(false)} className="inline-flex items-center gap-1">
            2025 Wrapped <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  )
}
