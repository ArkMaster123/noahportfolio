"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll, stagger } from "animejs"
import { ArrowRight, ArrowUpRight, Rocket, Bot, BarChart3, Lightbulb, Wrench, Presentation } from "lucide-react"

const services = [
  {
    icon: Rocket,
    title: "RAPID MVPs",
    description: "Transform your idea into a working product in weeks, not months. Validate fast, iterate faster.",
    cta: "Build with us",
  },
  {
    icon: Bot,
    title: "AI Automations",
    description: "Intelligent chatbots, agent swarms, and workflow automation that actually deliver ROI.",
    cta: "Automate now",
  },
  {
    icon: BarChart3,
    title: "AI Audits",
    description: "Comprehensive assessment of your AI readiness with actionable recommendations.",
    cta: "Get audited",
  },
  {
    icon: Lightbulb,
    title: "AI Strategy",
    description: "Predictive analytics and AI implementation roadmaps for businesses of all sizes.",
    cta: "Strategize",
  },
  {
    icon: Wrench,
    title: "RFP Generation",
    description: "AI-powered proposal generation that wins contracts and closes deals faster.",
    cta: "Win more",
  },
  {
    icon: Presentation,
    title: "Workshops",
    description: "Interactive sessions including 'When not to use AI' across HR, Manufacturing, and Publishing.",
    cta: "Book session",
  },
]

const skins = [
  "bg-paper text-ink",
  "bg-flame text-ink",
  "bg-ink text-paper",
  "bg-paper2 text-ink",
  "bg-flame text-ink",
  "bg-paper text-ink",
]

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return

      animate(".svc-line", {
        id: "Services title rise",
        y: { from: "110%", to: "0%" },
        duration: 1200,
        ease: "out(4)",
        delay: stagger(140, { from: "first" }),
        autoplay: onScroll({
          id: "Services title observer",
          target: ".svc-title",
          enter: "88% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
        }),
      })

      animate(".svc-star", {
        id: "Services star spin",
        rotate: { from: 0, to: 540 },
        ease: "linear",
        autoplay: onScroll({
          id: "Services star observer",
          target: ".svc-section",
          enter: "start end",
          leave: "end start",
          sync: 0.3,
        }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="svc-section relative bg-cobalt px-5 py-28 text-paper sm:px-8 md:px-14 md:py-44">
      <div className="mx-auto grid max-w-[96rem] gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="mono mb-8">(05) — What I do</p>
          <h2 className="svc-title font-[family-name:var(--font-instrument)] text-[clamp(3.6rem,10vw,9.5rem)] leading-[0.9]">
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="svc-line block">Services &amp;</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span className="svc-line block italic text-flame">Expertise</span>
            </span>
          </h2>
          <div className="svc-star mt-10 hidden w-fit font-[family-name:var(--font-instrument)] text-[9rem] leading-none text-flame lg:block">✺</div>
          <a
            href="https://bornandbrand.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-sm font-semibold uppercase tracking-wide text-ink transition-transform duration-500 hover:scale-105 md:text-base"
          >
            EXPLORE BORN & BRAND
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        <ul className="lg:col-span-7">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="sticky mb-6"
              style={{ top: `${6.5 + i * 1.1}rem` }}
            >
              <div className={`flex min-h-[22rem] flex-col rounded-[2rem] p-7 shadow-[0_-12px_40px_rgba(0,0,0,0.18)] md:min-h-[26rem] md:p-10 ${skins[i]}`}>
                <div className="mono flex items-center justify-between">
                  <span>No. {String(i + 1).padStart(2, "0")}</span>
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-8 font-[family-name:var(--font-instrument)] text-[clamp(2.8rem,5.6vw,5.4rem)] italic leading-[0.92]">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed opacity-85 text-pretty md:text-lg">{service.description}</p>
                <span className="mono mt-auto inline-flex items-center gap-2 pt-8">
                  {service.cta} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
