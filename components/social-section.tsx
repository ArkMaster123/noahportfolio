"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll, stagger } from "animejs"
import { Linkedin, Globe, ArrowUpRight, Coffee } from "lucide-react"

const languages = [
  { lang: "English", level: "Native" },
  { lang: "Spanish", level: "Professional" },
  { lang: "Italian", level: "Professional" },
  { lang: "Portuguese", level: "Working" },
]

export default function SocialSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      animate(".con-line", {
        id: "Contact title rise",
        y: { from: "110%", to: "0%" },
        duration: 1300,
        ease: "out(4)",
        delay: stagger(150, { from: "first" }),
        autoplay: onScroll({
          id: "Contact title observer",
          target: ".con-title",
          enter: "92% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".con-fade", {
        id: "Contact details fade",
        opacity: { from: 0, to: 1 },
        y: { from: 28, to: 0 },
        duration: 1000,
        ease: "out(3)",
        delay: stagger(110, { from: "first" }),
        autoplay: onScroll({
          id: "Contact details observer",
          target: ".con-body",
          enter: "92% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".con-sun", {
        id: "Contact sun rise",
        y: { from: 260, to: 0 },
        ease: "linear",
        autoplay: onScroll({
          id: "Contact sun observer",
          target: ".con-section",
          enter: "end end",
          leave: "end start",
          sync: 0.4,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="social-section" ref={ref} className="con-section relative overflow-hidden bg-flame px-5 py-28 text-ink sm:px-8 md:px-14 md:py-44">
      <div className="con-sun pointer-events-none absolute -bottom-[38vmin] -right-[18vmin] h-[80vmin] w-[80vmin] rounded-full bg-ink" />
      <div id="contact" className="relative mx-auto max-w-[96rem]">
        <p className="mono mb-8 md:mb-12">(06) — Contact</p>

        <h2 className="con-title font-[family-name:var(--font-instrument)] text-[clamp(5rem,23vw,24rem)] leading-[0.8] tracking-[-0.04em]">
          <span className="block overflow-hidden pb-[0.12em]">
            <span className="con-line block">Let's</span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span className="con-line block italic md:pl-[0.4em]">connect</span>
          </span>
        </h2>

        <div className="con-body mt-20 grid gap-14 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="con-fade max-w-2xl text-2xl leading-snug text-pretty md:text-4xl">
              Keen to explore how AI can spice up your business? Let's chat over a virtual coffee (or a real one, if
              you're in London!).
            </p>
            <a
              href="mailto:noah@bornandbrand.com"
              className="con-fade group mt-10 inline-flex items-center gap-3 border-b-[5px] border-ink pb-1 font-[family-name:var(--font-instrument)] text-[clamp(1.8rem,5vw,4.6rem)] italic leading-tight"
            >
              noah@bornandbrand.com
              <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-12 md:w-12" />
            </a>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <div className="con-fade flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/noahsantoni/" target="_blank" rel="noopener noreferrer" className="mono inline-flex items-center gap-2 rounded-full bg-ink px-6 py-4 text-paper transition-transform duration-300 hover:scale-105">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a href="https://bornandbrand.com" target="_blank" rel="noopener noreferrer" className="mono inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-4 transition-colors duration-300 hover:bg-ink hover:text-paper">
                <Globe className="h-4 w-4" />
                Born & Brand
              </a>
            </div>
            <p className="con-fade mono mt-8 flex items-center gap-2">
              <Coffee className="h-4 w-4" />
              London, England, United Kingdom
            </p>
            <div className="con-fade mt-12">
              <p className="mono mb-3 opacity-70">Languages</p>
              <ul className="border-t-2 border-ink">
                {languages.map((l) => (
                  <li key={l.lang} className="flex items-baseline justify-between border-b-2 border-ink py-3">
                    <span className="font-[family-name:var(--font-instrument)] text-3xl italic">{l.lang}</span>
                    <span className="mono">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
