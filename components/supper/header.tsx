"use client"

import { useEffect, useRef, useState } from "react"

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

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-cloth">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#top" className="f-display text-[22px] leading-none">
          Noah Santoni
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] transition-colors duration-[140ms] hover:text-tomato">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#reserve" className="btn btn-primary hidden sm:inline-flex">
            Book Noah
          </a>
          <button
            type="button"
            className="btn btn-secondary lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Sections"}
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
            Book Noah to speak
          </a>
        </div>
      )}
    </header>
  )
}
