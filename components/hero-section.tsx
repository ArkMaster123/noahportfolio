"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, createTimeline, onScroll, stagger, svg } from "animejs"
import { ArrowDown } from "lucide-react"

const ticker = "AI Innovation ✺ Growth Leadership ✺ AI Innovation ✺ Growth Leadership ✺ "

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      createTimeline({ id: "Hero intro", defaults: { ease: "out(4)" } })
        .add(".hero-patch", {
          id: "Hero patch pop",
          scale: { from: 0.4, to: 1 },
          rotate: { from: -40, to: 0 },
          opacity: { from: 0, to: 1 },
          duration: 1500,
          ease: "outBack",
        }, 1900)
        .add(".hero-name-line", {
          id: "Hero name rise",
          y: { from: "115%", to: "0%" },
          duration: 1300,
          delay: stagger(160, { from: "first" }),
        }, 2300)
        .add(".hero-fade", {
          id: "Hero details fade",
          opacity: { from: 0, to: 1 },
          y: { from: 16, to: 0 },
          duration: 900,
          delay: stagger(120, { from: "first" }),
        }, 2900)

      animate(".hero-ring", {
        id: "Hero ring spin",
        rotate: 360,
        duration: 26000,
        ease: "linear",
        loop: true,
      })

      animate(".hero-sat", {
        ...svg.createMotionPath(".hero-orbit"),
        id: "Hero satellite orbit",
        duration: 16000,
        ease: "linear",
        loop: true,
      })

      animate(".hero-ticker-track", {
        id: "Hero ticker",
        x: { from: "0%", to: "-50%" },
        duration: 30000,
        ease: "linear",
        loop: true,
      })

      animate(".hero-patch-wrap", {
        id: "Hero patch parallax",
        y: { from: 0, to: 220 },
        ease: "linear",
        autoplay: onScroll({
          id: "Hero patch parallax observer",
          target: ".hero-stage",
          enter: "start start",
          leave: "end start",
          sync: 0.3,
        }),
      })

      animate(".hero-name-wrap", {
        id: "Hero name parallax",
        y: { from: 0, to: -120 },
        ease: "linear",
        autoplay: onScroll({
          id: "Hero name parallax observer",
          target: ".hero-stage",
          enter: "start start",
          leave: "end start",
          sync: 0.3,
        }),
      })
    })
    return () => {
      // Motion-path animations read their SVG path on revert; it can already be detached on unmount.
      try {
        scope.revert()
      } catch {}
    }
  }, [])

  return (
    <section id="top" ref={ref} className="relative bg-paper text-ink">
      <div className="hero-stage relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-24 pt-24 sm:px-8 md:px-14">
        {/* patch + orbit */}
        <div className="hero-patch-wrap absolute left-1/2 top-[50%] z-10 -translate-x-1/2 -translate-y-1/2 md:left-[62%] md:top-[52%]">
          <div className="relative h-[min(82vw,46svh)] w-[min(82vw,46svh)] md:h-[min(36vw,60svh)] md:w-[min(36vw,60svh)]">
            <svg
              viewBox="0 0 1000 1000"
              className="pointer-events-none absolute -inset-[45%] h-[190%] w-[190%] -rotate-[22deg] overflow-visible"
              aria-hidden
            >
              <ellipse className="hero-orbit" cx="500" cy="500" rx="470" ry="165" fill="none" stroke="#0e0e10" strokeOpacity="0.35" strokeDasharray="3 9" />
              <g className="hero-sat">
                <polygon points="-16,-9 16,0 -16,9 -9,0" fill="#2a3cf0" />
              </g>
            </svg>

            <div className="hero-patch absolute inset-0">
              <svg viewBox="0 0 400 400" className="hero-ring absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <path id="hero-ring-path" d="M200,200 m-172,0 a172,172 0 1,1 344,0 a172,172 0 1,1 -344,0" />
                </defs>
                <text className="fill-ink" style={{ fontFamily: "var(--font-jetbrains)", fontSize: 21, letterSpacing: 4, fontWeight: 600 }}>
                  <textPath href="#hero-ring-path" textLength="1070" lengthAdjust="spacing">
                    HEAD OF GROWTH AT GROUNDCTRL ✺ FOUNDER AT BORN &amp; BRAND ✺{" "}
                  </textPath>
                </text>
              </svg>
              <div className="hero-disc absolute inset-[15%] rounded-full bg-flame">
                <div className="absolute inset-[9%] rounded-full border border-ink/40" />
                <div className="absolute inset-[22%] rounded-full border border-ink/40" />
                <div className="absolute inset-[35%] rounded-full border border-ink/40" />
              </div>
            </div>
          </div>
        </div>

        {/* name */}
        <div className="hero-name-wrap pointer-events-none relative z-20">
          <h1 className="font-[family-name:var(--font-instrument)] italic leading-[0.8] tracking-[-0.04em] text-[clamp(5.5rem,27vw,27rem)] md:text-[clamp(7rem,24vw,26rem)]">
            <span className="block overflow-hidden pb-[0.1em] pr-[0.1em]">
              <span className="hero-name-line block">Noah</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] pr-[0.1em] text-right md:-mt-[0.1em]">
              <span className="hero-name-line block">Santoni</span>
            </span>
          </h1>
        </div>

        <div className="relative z-20 flex items-end justify-between gap-6">
          <p className="hero-fade max-w-[16rem] text-base leading-snug md:text-xl">
            Head of Growth at GroundCtrl
            <br />
            <span className="text-flame">Founder at Born & Brand</span>
          </p>
          <p className="hero-fade mono inline-flex items-center gap-2">
            Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </p>
        </div>

        {/* ticker band */}
        <div className="absolute inset-x-[-4vw] bottom-4 z-30 -rotate-[1.6deg] overflow-hidden bg-ink py-3 text-paper md:bottom-6 md:py-4">
          <div className="hero-ticker-track flex w-max whitespace-nowrap font-[family-name:var(--font-instrument)] text-3xl italic md:text-5xl">
            <span>{ticker}</span>
            <span>{ticker}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
