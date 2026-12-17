"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll, stagger } from "animejs"

const stats = [
  { value: "9+", label: "Years Experience", tone: "text-ink" },
  { value: "£1.5M", label: "Pipeline Built", tone: "text-flame" },
  { value: "£100k+", label: "Revenue (12 months)", tone: "text-cobalt" },
  { value: "200+", label: "Community Members", tone: "text-ink" },
]

const words: { t: string; hl?: boolean }[] = [
  { t: "Transforming", hl: true },
  { t: "complex" },
  { t: "AI" },
  { t: "into" },
  { t: "real" },
  { t: "business", hl: true },
  { t: "value." },
  { t: "From" },
  { t: "startups" },
  { t: "to" },
  { t: "FTSE", hl: true },
  { t: "100", hl: true },
  { t: "companies." },
]

export default function MissionSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      animate(".about-word", {
        id: "About words light up",
        opacity: { from: 0.12, to: 1 },
        ease: "linear",
        delay: stagger(70, { from: "first" }),
        autoplay: onScroll({
          id: "About words observer",
          target: ".about-statement",
          enter: "85% start",
          leave: "45% end",
          sync: 0.5,
        }),
      })

      animate(".about-stat-num", {
        id: "About numbers rise",
        y: { from: "108%", to: "0%" },
        duration: 1100,
        ease: "out(4)",
        delay: stagger(110, { from: "first" }),
        autoplay: onScroll({
          id: "About numbers observer",
          target: ".about-stats",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".about-rule", {
        id: "About rules draw",
        scaleX: { from: 0, to: 1 },
        duration: 1200,
        ease: "out(4)",
        delay: stagger(110, { from: "first" }),
        autoplay: onScroll({
          id: "About rules observer",
          target: ".about-stats",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".about-para", {
        id: "About paragraph fade",
        opacity: { from: 0, to: 1 },
        y: { from: 28, to: 0 },
        duration: 1000,
        ease: "out(3)",
        autoplay: onScroll({
          id: "About paragraph observer",
          target: ".about-para-wrap",
          enter: "92% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="relative bg-paper px-5 py-28 text-ink sm:px-8 md:px-14 md:py-44">
      <div className="mx-auto max-w-[96rem]">
        <p className="mono mb-8 md:mb-12">(02) — About</p>

        <h2 className="about-statement font-[family-name:var(--font-instrument)] text-[clamp(2.6rem,8.4vw,8.4rem)] leading-[0.98]">
          {words.map((w) => (
            <span key={w.t + (w.hl ? "h" : "")} className={`about-word inline-block pr-[0.22em] ${w.hl ? "italic text-flame" : ""}`}>
              {w.t}
            </span>
          ))}
        </h2>

        <div className="about-stats mt-24 grid grid-cols-2 gap-x-6 gap-y-14 md:mt-40 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="about-rule h-px origin-left bg-ink" />
              <div className="mt-5 overflow-hidden pb-2">
                <div className={`about-stat-num font-[family-name:var(--font-instrument)] text-[clamp(3.2rem,8.4vw,8rem)] italic leading-[0.95] ${s.tone}`}>
                  {s.value}
                </div>
              </div>
              <p className="mono mt-2 opacity-70">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="about-para-wrap mt-24 grid md:mt-40 md:grid-cols-12">
          <p className="about-para text-xl leading-relaxed text-pretty md:col-span-7 md:col-start-6 md:text-3xl md:leading-snug">
            From enterprise sales at Google and BAE Systems to founding AI companies and keynoting Vercel's NextJS
            Conference. Nine years of transforming businesses, now building AI products, automations, and growth
            strategies that turn complexity into commercial results.
          </p>
        </div>
      </div>
    </section>
  )
}
