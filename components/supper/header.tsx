"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { BOOK_LABEL } from "./data"

const links = [
  { label: "Menu", href: "#menu" },
  { label: "The host", href: "#host" },
  { label: "Seating plan", href: "#table" },
  { label: "Career", href: "#career" },
  { label: "À la carte", href: "#carte" },
  { label: "Where I eat", href: "#spots" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      triggerRef.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-cloth">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-2 px-5 md:gap-4 md:px-10 lg:gap-5 xl:gap-6">
        <a href="#top" className="f-display shrink-0 whitespace-nowrap text-[19px] leading-none sm:text-[22px]">
          Noah Santoni
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-x-5 whitespace-nowrap lg:flex xl:gap-x-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] transition-colors duration-[140ms] hover:text-tomato">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a href="#reserve" className="btn btn-primary whitespace-nowrap px-3 text-[14px] sm:px-[1.4rem] sm:text-base">
            {BOOK_LABEL}
          </a>
          <button
            ref={triggerRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-char transition-colors duration-[140ms] hover:bg-char hover:text-cloth lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" ref={panelRef} className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-cloth px-5 py-10 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="f-display flex min-h-[56px] items-center border-b border-rule text-[30px]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#reserve" onClick={() => setOpen(false)} className="btn btn-primary mt-10 w-full justify-center">
            {BOOK_LABEL}
          </a>
        </div>
      )}
    </header>
  )
}
