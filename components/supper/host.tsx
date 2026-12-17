"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll } from "animejs"
import { stats } from "./data"

export default function Host() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return
      // The bill prints out of its slot as it scrolls into view.
      animate(".bill-paper", {
        id: "Bill print",
        y: { from: "-72%", to: "0%" },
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
    <section id="host" ref={ref} className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[84rem] gap-16 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-7">
          <p className="f-ticket caps text-[15px] text-tomato">The host</p>
          <h2 className="f-display mt-5 text-[clamp(1.9rem,3.6vw,2.6rem)] leading-[1.15]">
            Transforming complex AI into real business value. From startups to FTSE 100 companies.
          </h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed">
            <p>
              What I'm really about is connecting people. Train, plane or bus, I'll find someone random to chat to, and
              more often than not an introduction comes out of it.
            </p>
            <p className="text-smoke">
              From enterprise sales at Google and BAE Systems to founding AI companies and keynoting Vercel's NextJS
              Conference. Nine years of transforming businesses, now building AI products, automations, and growth
              strategies that turn complexity into commercial results.
            </p>
          </div>
        </div>

        <div className="md:col-span-5 md:pl-6">
          <div className="bill-slot relative mx-auto max-w-[24rem] overflow-hidden pt-3">
            <div className="absolute inset-x-0 top-0 z-10 h-3 rounded-[2px] bg-char" aria-hidden />
            <div className="bill-paper f-ticket border border-t-0 border-rule bg-cloth px-7 pb-8 pt-7 text-[15px]">
              <p className="caps text-center text-[16px] font-bold">The bill</p>
              <p className="mt-1 text-center text-smoke">Table 1 · Noah Santoni</p>
              <div className="my-5 border-t border-dashed border-char/40" />
              <dl className="space-y-3">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-2">
                    <dt>{s.label}</dt>
                    <span className="leader" aria-hidden />
                    <dd className="font-bold tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="my-5 border-t border-dashed border-char/40" />
              <p className="text-center text-smoke">Service included · thank you</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
