"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { createScope, createTimeline, splitText, stagger } from "animejs"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [pending, setPending] = useState(true)

  useEffect(() => {
    const splits: { revert: () => unknown }[] = []
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      const kicker = splitText(".hero-kicker", { chars: true })
      const name = splitText(".hero-name", { chars: { wrap: "clip" } })
      splits.push(kicker, name)

      // Opening sequence: the ticket prints, the name is set letter by letter,
      // the rule is drawn under it, the photo is pulled up like a print, then the details arrive.
      const intro = createTimeline({ id: "Hero intro", defaults: { ease: "out(4)" } })
      intro
        .add(kicker.chars, {
          id: "Ticket print",
          opacity: { from: 0, to: 1 },
          duration: 1,
          delay: stagger(32, { from: "first" }),
        }, 0)
        .add(name.chars, {
          id: "Name rise",
          y: { from: "115%", to: "0%" },
          rotate: { from: 6, to: 0 },
          duration: 1000,
          delay: stagger(45, { from: "first" }),
        }, 280)
        .add(".hero-rule", {
          id: "Rule draw",
          scaleX: { from: 0, to: 1 },
          duration: 900,
          ease: "inOut(3)",
        }, 900)
        .add(".hero-print", {
          id: "Print reveal",
          clipPath: { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
          duration: 1100,
          ease: "inOut(3)",
        }, 500)
        .add(".hero-photo", {
          id: "Photo settle",
          scale: { from: 1.18, to: 1 },
          duration: 1600,
        }, 500)
        .add(".hero-detail", {
          id: "Details rise",
          opacity: { from: 0, to: 1 },
          y: { from: 18, to: 0 },
          duration: 700,
          delay: stagger(90, { from: "first" }),
        }, 1100)
      intro.init()
    })
    setPending(false)
    return () => {
      scope.revert()
      splits.forEach((s) => s.revert())
    }
  }, [])

  return (
    <section id="top" ref={ref} className={`border-b border-rule ${pending ? "hero-pending" : ""}`}>
      <noscript>
        <style>{".hero-pending [data-intro]{opacity:1!important}"}</style>
      </noscript>
      <div className="mx-auto grid max-w-[84rem] gap-12 px-5 pb-16 pt-14 md:grid-cols-12 md:gap-10 md:px-10 md:pb-24 md:pt-24">
        <div className="md:col-span-7 md:pt-6">
          <p data-intro className="hero-kicker f-ticket caps text-[15px] text-tomato">
            An evening with
          </p>
          <h1 data-intro className="hero-name f-display mt-5 text-[clamp(3.6rem,10.5vw,9.5rem)] leading-[0.95] tracking-[-0.02em]">
            Noah
            <br />
            Santoni
          </h1>
          <div data-intro className="hero-rule mt-6 h-[3px] w-full max-w-[34rem] origin-left bg-tomato" aria-hidden />
          <p data-intro className="hero-detail f-display caps mt-8 text-[clamp(1.05rem,1.6vw,1.42rem)]">
            Connector · Cook · AI &amp; growth speaker
          </p>
          <p data-intro className="hero-detail mt-5 max-w-[34rem] text-[clamp(1.1rem,1.5vw,1.33rem)] leading-relaxed text-smoke">
            Train, plane or bus, I'll find someone to talk to. More often than not, an introduction comes out of it.
          </p>
          <p data-intro className="hero-detail f-ticket mt-6 text-[15px] text-smoke">
            Head of Growth at GroundCtrl · Founder at Born &amp; Brand
          </p>
          <div data-intro className="hero-detail mt-10 flex flex-wrap items-center gap-3">
            <a href="#reserve" className="btn btn-primary">
              Book Noah to speak
            </a>
            <a href="#menu" className="btn btn-secondary">
              Read the menu <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <figure data-intro className="hero-print md:col-span-5">
          <div className="border border-char bg-cloth p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-linen">
              <div className="hero-photo absolute inset-0">
                <Image
                  src="/events/nextjsconference.jpeg"
                  alt="Noah Santoni speaking on stage at a Next.js Conf watch party in London"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <figcaption className="f-ticket mt-3 flex justify-between gap-4 text-[14px] text-smoke">
            <span>Next.js Conf, London</span>
            <span>On stage</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
