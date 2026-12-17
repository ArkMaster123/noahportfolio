"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll, stagger } from "animejs"

const achievements = [
  { title: "3rd Place", subtitle: "Cloudflare Hackathon", description: "MCP for AI Psychosis project" },
  { title: "4th Place", subtitle: "Anthropic & Lovable", description: "AI Agents for Trade Industry" },
  { title: "RAION SAIF", subtitle: "Gibraltar Invitation", description: "Leading 25 elite global talent" },
  { title: "40%", subtitle: "Efficiency Boost", description: "Fintech AI agent swarms" },
  { title: "30%", subtitle: "Cost Reduction", description: "Healthcare chatbots" },
  { title: "25%", subtitle: "Avg Revenue Growth", description: "For 50+ entrepreneurs" },
]

const skins = [
  "bg-flame text-ink -rotate-6",
  "bg-ink text-paper rotate-3",
  "bg-cobalt text-paper -rotate-3",
  "bg-ink text-paper rotate-6",
  "bg-flame text-ink rotate-2",
  "bg-cobalt text-paper -rotate-6",
]

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      animate(".ach-line", {
        id: "Achievements title rise",
        y: { from: "110%", to: "0%" },
        duration: 1200,
        ease: "out(4)",
        delay: stagger(140, { from: "first" }),
        autoplay: onScroll({
          id: "Achievements title observer",
          target: ".ach-title",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".ach-patch", {
        id: "Achievements patches pop",
        scale: { from: 0.3, to: 1 },
        opacity: { from: 0, to: 1 },
        duration: 1300,
        ease: "outBack",
        delay: stagger(120, { from: "first" }),
        autoplay: onScroll({
          id: "Achievements patches observer",
          target: ".ach-grid",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="achievements" ref={ref} className="relative overflow-hidden bg-paper2 px-5 py-28 text-ink sm:px-8 md:px-14 md:py-44">
      <div className="mx-auto max-w-[96rem]">
        <p className="mono mb-8 md:mb-12">(04) — Achievements</p>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="ach-title font-[family-name:var(--font-instrument)] text-[clamp(3.6rem,12vw,11rem)] leading-[0.9] md:col-span-8">
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="ach-line block">Key</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="ach-line block italic text-flame">Achievements</span>
            </span>
          </h2>
          <p className="text-lg text-pretty md:col-span-4 md:text-xl">
            2025 has been WILD - hackathon wins, speaking engagements, and recognition from sovereign wealth funds.
          </p>
        </div>

        <div className="ach-grid mt-20 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-32 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <div key={a.title + a.subtitle} className="flex justify-center">
              <div
                className={`ach-patch group flex aspect-square w-full max-w-[22rem] flex-col items-center justify-center rounded-full p-8 text-center transition-transform duration-500 hover:rotate-0 hover:scale-105 ${skins[i]}`}
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-current/50 p-6">
                  <span className="mono">{a.subtitle}</span>
                  <span className="my-3 font-[family-name:var(--font-instrument)] text-[clamp(2.6rem,4.8vw,4.4rem)] italic leading-[0.9]">
                    {a.title}
                  </span>
                  <span className="max-w-[11rem] text-sm leading-snug opacity-85">{a.description}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
