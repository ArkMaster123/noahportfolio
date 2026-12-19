"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll } from "animejs"
import { stats } from "./data"

export default function Host() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 1024px)" },
    }).add((self) => {
      // Reduced motion, mobile and tablet keep the bill fully printed.
      if (!self || self.matches.reduce || !self.matches.desktop) return
      // The bill prints out of its slot, top down, as it scrolls into view.
      animate(".bill-paper", {
        id: "Bill print",
        clipPath: { from: "inset(0% 0% 100% 0%)", to: "inset(0% 0% 0% 0%)" },
        ease: "linear",
        autoplay: onScroll({
          id: "Bill print observer",
          target: ".bill-slot",
          enter: "95% start",
          leave: "55% start",
          sync: 0.5,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="host" ref={ref} className="py-20 md:py-28">
      <div className="mx-auto grid max-w-[84rem] gap-5 px-5 md:gap-8 md:px-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-7 lg:pt-2">
          <h2 className="f-display max-w-[13em] text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">
            What I'm really about is connecting people.
          </h2>
          <p className="mt-4 max-w-[35rem] text-[clamp(1.02rem,1.25vw,1.2rem)] leading-[1.6] text-char md:mt-7 md:leading-relaxed">
            From enterprise sales at Google and BAE Systems to founding AI companies and keynoting Vercel's Next.js
            Conference. Nine years of transforming businesses, now building AI products, automations, and growth
            strategies that turn complexity into commercial results.
          </p>
        </div>

        <div className="lg:col-span-5 lg:pl-4 xl:pl-8">
          <div className="bill-slot relative max-w-[24rem] overflow-hidden pt-3 lg:ml-auto">
            <div className="absolute inset-x-0 top-0 z-10 h-3 rounded-[2px] bg-char" aria-hidden />
            <div className="bill-paper f-ticket border border-t-0 border-rule bg-cloth px-6 pb-4 pt-4 text-[15px] md:px-7 md:pb-8 md:pt-7">
              <p className="caps text-center text-[16px] font-bold">The bill</p>
              <p className="mt-1 text-center text-smoke">Table 1 · Noah Santoni</p>
              <div className="my-3 border-t border-dashed border-char/40 md:my-5" />
              <dl className="space-y-2.5 md:space-y-3">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-2">
                    <dt>{s.label}</dt>
                    <span className="leader" aria-hidden />
                    <dd className="font-bold tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="my-3 border-t border-dashed border-char/40 md:my-5" />
              <p className="text-center text-smoke">Service included · thank you</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
