"use client"

import { useState } from "react"
import { mainButton } from "./site"

const sides = [
  {
    id: "curious",
    label: "I'm just curious",
    img: { src: "/comic/mate.webp", width: 420, height: 726, alt: "" },
    tipImg: { src: "/comic/bulb.webp", width: 300, height: 412 },
    title: "Start really small",
    text: "Make it fun. Type this:",
    prompt: "Build me a one-page website about my favourite food. Ask me 3 easy questions first.",
  },
  {
    id: "daily",
    label: "I use it every day",
    img: { src: "/comic/gran.webp", width: 460, height: 748, alt: "" },
    tipImg: { src: "/comic/robot-cross.webp", width: 300, height: 705 },
    title: "Make it your customer",
    text: "When it says it's finished, paste this:",
    prompt:
      "You're my customer now. You're tired, you're on your phone and you don't trust me. What makes you want to leave? Be blunt. Worst first.",
  },
]

export default function PickYourSide() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section className="sides torn" aria-labelledby="sides-title">
      <h2 className="shout" id="sides-title">
        Pick your side
      </h2>
      <div className="panels" data-open={open ?? undefined}>
        {sides.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`panel panel-${s.id}`}
            aria-expanded={open === s.id}
            aria-controls={`tip-${s.id}`}
            onClick={() => setOpen(open === s.id ? null : s.id)}
          >
            <img {...s.img} loading="lazy" />
            <span className="panel-label">{s.label}</span>
          </button>
        ))}
      </div>
      {sides.map((s) => (
        <div key={s.id} id={`tip-${s.id}`} className={`tip tip-${s.id}`} hidden={open !== s.id}>
          <div className="tip-head">
            <div>
              <h3 className="shout">{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <img {...s.tipImg} alt="" loading="lazy" />
          </div>
          <blockquote>{s.prompt}</blockquote>
          <a className="button" href="#skills">
            {mainButton}
          </a>
        </div>
      ))}
    </section>
  )
}
