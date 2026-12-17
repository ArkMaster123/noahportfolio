"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { animate, createDraggable, createScope, onScroll, stagger } from "animejs"
import { Mic } from "lucide-react"

const polaroids = [
  { src: "/events/nextjsconference.jpeg", mx: "30%", dx: "12%", mt: "6%", dt: "8%", rot: "-rotate-6" },
  { src: "/events/vercelv0event.png", mx: "68%", dx: "32%", mt: "18%", dt: "38%", rot: "rotate-3" },
  { src: "/events/lightningaielevenlabsclone.jpeg", mx: "34%", dx: "52%", mt: "40%", dt: "6%", rot: "rotate-6" },
  { src: "/events/DrupalAIConference.jpeg", mx: "66%", dx: "72%", mt: "60%", dt: "34%", rot: "-rotate-3" },
  { src: "/events/SurreyDevs.jpeg", mx: "36%", dx: "90%", mt: "78%", dt: "10%", rot: "-rotate-12" },
]

const speakingEngagements = [
  {
    event: "Vercel NextJS Conference",
    venue: "Virtual / Global",
    audience: "Developer Community",
    topic: "WordPress to NextJS Migrations & AI-Powered Development",
    type: "Keynote Speaker",
  },
  {
    event: "Cloudflare Hackathon",
    venue: "Virtual",
    audience: "Global Developer Community",
    topic: "MCP for AI Psychosis (3rd Place)",
    type: "Hackathon (3rd Place)",
  },
  {
    event: "RAION SAIF, Gibraltar",
    venue: "Gibraltar",
    audience: "25 Elite Global Talents",
    topic: "AI Product Development & Vibe Coding",
    type: "Invited Leader",
  },
]

export default function SpeakingSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    let z = 10
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      createDraggable(".polaroid", {
        container: ".spk-table",
        onGrab: (d) => {
          z += 1
          d.$target.style.zIndex = String(z)
        },
      })

      if (self?.matches.reduce) return

      animate(".spk-line", {
        id: "Speaking title rise",
        y: { from: "110%", to: "0%" },
        duration: 1200,
        ease: "out(4)",
        delay: stagger(140, { from: "first" }),
        autoplay: onScroll({
          id: "Speaking title observer",
          target: ".spk-title",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".spk-row", {
        id: "Speaking rows rise",
        opacity: { from: 0, to: 1 },
        y: { from: 50, to: 0 },
        duration: 1000,
        ease: "out(3)",
        delay: stagger(140, { from: "first" }),
        autoplay: onScroll({
          id: "Speaking rows observer",
          target: ".spk-list",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".polaroid", {
        id: "Speaking polaroids drop",
        y: { from: -120, to: 0 },
        opacity: { from: 0, to: 1 },
        duration: 1200,
        ease: "outBack",
        delay: stagger(130, { from: "first" }),
        autoplay: onScroll({
          id: "Speaking polaroids observer",
          target: ".spk-table",
          enter: "85% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="speaking" ref={ref} className="relative overflow-hidden bg-paper2 px-5 py-28 text-ink sm:px-8 md:px-14 md:py-44">
      <div className="mx-auto max-w-[96rem]">
        <p className="mono mb-8 md:mb-12">(01) — On stage</p>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="spk-title font-[family-name:var(--font-instrument)] text-[clamp(3.4rem,11vw,10.5rem)] leading-[0.9] md:col-span-8">
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="spk-line block">Speaking</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="spk-line block italic text-cobalt">Engagements</span>
            </span>
          </h2>
          <p className="text-lg text-pretty md:col-span-4 md:text-xl">
            Recognized as a leading voice in AI innovation, sharing insights with hundreds of industry leaders,
            enterprise clients, and developers worldwide.
          </p>
        </div>

        <ol className="spk-list mt-20 md:mt-28">
          {speakingEngagements.map((e, i) => (
            <li key={e.event} className="spk-row group grid gap-x-8 gap-y-3 border-t-2 border-ink py-8 md:grid-cols-12 md:py-11">
              <span className="mono md:col-span-1">0{i + 1}</span>
              <div className="md:col-span-6">
                <span className="mono inline-block rounded-full bg-flame px-3 py-1.5">{e.type}</span>
                <h3 className="mt-4 font-[family-name:var(--font-instrument)] text-[clamp(2.2rem,4.6vw,4.4rem)] italic leading-[0.95] transition-colors duration-300 group-hover:text-cobalt">
                  {e.event}
                </h3>
              </div>
              <div className="md:col-span-5 md:pt-1">
                <p className="text-base text-pretty md:text-lg">{e.topic}</p>
                <p className="mono mt-4 opacity-60">
                  {e.venue} · {e.audience}
                </p>
              </div>
            </li>
          ))}
          <li className="border-t-2 border-ink" />
        </ol>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm opacity-70 md:text-base">
            Available for speaking engagements on AI innovation, business transformation, and cutting-edge technology
            solutions.
          </p>
          <a href="mailto:noah.santoni@gmail.com" className="mono inline-flex items-center gap-2 underline underline-offset-4">
            <Mic className="h-4 w-4" />
            Book for your event
          </a>
        </div>

        <p className="mono mt-24 text-center opacity-60">Drag the photos around ✺</p>
        <div className="spk-table relative mt-4 h-[78svh] overflow-hidden rounded-[2rem] bg-paper md:h-[88svh]">
          {polaroids.map((p) => (
            <div
              key={p.src}
              style={{ "--mx": p.mx, "--dx": p.dx, "--mt": p.mt, "--dt": p.dt } as React.CSSProperties}
              className={`polaroid absolute left-[var(--mx)] top-[var(--mt)] w-[44vw] -translate-x-1/2 cursor-grab touch-none select-none bg-white p-3 pb-12 shadow-[0_18px_40px_rgba(14,14,16,0.25)] active:cursor-grabbing md:left-[var(--dx)] md:top-[var(--dt)] md:w-[20vw] ${p.rot}`}
            >
              <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-flame/80" />
              <div className="relative aspect-[4/5] overflow-hidden bg-paper2">
                <Image
                  src={p.src}
                  alt="Noah Santoni speaking at an AI and developer event"
                  fill
                  draggable={false}
                  sizes="(max-width: 768px) 44vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
