"use client"

import { useRef } from "react"
import { tiktok } from "./site"

// Full page loads on purpose: /work and /2025-wrapped use a different root layout.
const links = [
  { href: "/", label: "Home" },
  { href: "/#skills", label: "Free skills" },
  { href: "/#stuck", label: "Free 30 minutes" },
  { href: "/about", label: "About me" },
  { href: "/speaking", label: "Speaking" },
  { href: "/work", label: "Work and CV" },
  { href: "/2025-wrapped", label: "My 2025" },
]

export default function Menu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <header className="bar">
      <a className="shout bar-name" href="/">
        Noah Santoni
      </a>
      <button
        type="button"
        className="burger"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span />
        <span />
        <span />
      </button>

      <dialog ref={dialog} className="menu" aria-label="Menu">
        <button type="button" className="menu-close shout" onClick={close}>
          Close
        </button>
        <nav aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a className="shout" href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="text-link" href={tiktok}>
          Follow @aiarkmaster
        </a>
      </dialog>
    </header>
  )
}
