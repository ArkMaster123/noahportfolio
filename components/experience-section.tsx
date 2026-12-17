"use client"

import { useEffect, useRef } from "react"
import { animate, createScope, onScroll, stagger, svg } from "animejs"
import { ArrowUpRight } from "lucide-react"

interface Experience {
  title: string
  company: string
  period: string
  location: string
  description: string
  highlights?: string[]
  link?: string
  current?: boolean
}

const experiences: Experience[] = [
  {
    title: "Head of Growth",
    company: "GroundCtrl",
    period: "Jul 2025 – Present",
    location: "Remote",
    description:
      "Built a £1.5M qualified pipeline and closed £100k+ in revenue from a standing start. Conceptualised and negotiated 'Sentinel' (an AI avatar solution) and pioneered 'Vibe Coding as a Service', training the team to ship AI products through prompt-driven development. Client base spans Market Research firms, US Federal Grant Suppliers, and Defence Contractors (NDAs in place).",
    highlights: ["£1.5M pipeline", "£100k+ revenue", "Defence & Federal clients", "Vibe Coding as a Service"],
    link: "https://groundctrl.space",
    current: true,
  },
  {
    title: "Founder & Developer",
    company: "Born & Brand",
    period: "Sept 2024 – Jun 2025",
    location: "London, UK",
    description:
      "Self-taught development using Claude Code and NextJS to build and ship AI products at pace, scaling to £100k+ revenue within 12 months with 3 contractors across 7+ concurrent projects. Built 'WebMD Clone' (distilling 4 years of clinical knowledge into a custom agentic AI) and flow.legal, a legaltech platform using multi-agent pipelines. Consulting clients included Eli Lilly.",
    highlights: ["£100k+ revenue", "Eli Lilly", "WebMD Clone", "flow.legal"],
    link: "https://bornandbrand.com",
  },
  {
    title: "Founder",
    company: "Whataidea Ltd",
    period: "Jun 2023 – Sept 2024",
    location: "Remote",
    description:
      "Built and sold an AI-powered sales tool, signing enterprise clients including Google, Crowdstrike, and BAE Systems. Product was disrupted by Claude MCPs and native AI tooling; made the deliberate decision to shut down and double down on building with the same technology.",
    highlights: ["Google", "Crowdstrike", "BAE Systems"],
    link: "https://whataidea.com",
  },
  {
    title: "Account Manager",
    company: "Euromonitor International",
    period: "Feb 2020 – Sept 2024",
    location: "London, UK",
    description:
      "Managed 19 global enterprise accounts (PepsiCo, Mondelez, Kellanova) across a £6M portfolio. Achieved 115% renewal rate through strategic account planning and measurable client value delivery.",
    highlights: ["19 enterprise accounts", "£6M portfolio", "115% renewal rate"],
  },
  {
    title: "Business Development Manager, Teamsports",
    company: "Pentland Brands",
    period: "Jan 2018 – Jul 2019",
    location: "London, UK",
    description:
      "Managed a £1M EMEA P&L; negotiated distributor agreements adding £100k annual incremental revenue and drove 80% year-on-year secondary distributor sales growth.",
    highlights: ["£1M EMEA P&L", "80% YoY sales growth"],
  },
]

const skins = [
  "bg-flame text-ink",
  "bg-paper text-ink",
  "bg-cobalt text-paper",
  "bg-paper2 text-ink",
  "bg-paper text-ink",
]

export default function ExperienceSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: {
        reduce: "(prefers-reduced-motion: reduce)",
        desk: "(min-width: 768px)",
      },
    }).add((self) => {
      if (self?.matches.reduce) return

      if (self?.matches.desk) {
        animate(".fl-track", {
          id: "Flight track desktop",
          x: { from: "0%", to: "-66.9%" },
          ease: "linear",
          autoplay: onScroll({
            id: "Flight track desktop observer",
            target: ".fl-section",
            enter: "start start",
            leave: "end end",
            sync: 0.25,
          }),
        })
      } else {
        animate(".fl-track", {
          id: "Flight track mobile",
          x: { from: "0%", to: "-80.8%" },
          ease: "linear",
          autoplay: onScroll({
            id: "Flight track mobile observer",
            target: ".fl-section",
            enter: "start start",
            leave: "end end",
            sync: 0.25,
          }),
        })
      }

      animate(".fl-rocket", {
        ...svg.createMotionPath(".fl-path"),
        id: "Flight rocket",
        ease: "linear",
        autoplay: onScroll({
          id: "Flight rocket observer",
          target: ".fl-section",
          enter: "start start",
          leave: "end end",
          sync: 0.25,
        }),
      })

      animate(svg.createDrawable(".fl-trail"), {
        id: "Flight trail draw",
        draw: "0 1",
        ease: "linear",
        autoplay: onScroll({
          id: "Flight trail observer",
          target: ".fl-section",
          enter: "start start",
          leave: "end end",
          sync: 0.25,
        }),
      })

      animate(".fl-title-line", {
        id: "Flight title rise",
        y: { from: "110%", to: "0%" },
        duration: 1200,
        ease: "out(4)",
        delay: stagger(140, { from: "first" }),
        autoplay: onScroll({
          id: "Flight title observer",
          target: ".fl-section",
          enter: "60% start",
          leave: "start end",
          sync: "play none",
          repeat: false,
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
    <section id="experience" ref={ref} className="fl-section relative h-[520vh] bg-ink text-paper">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p className="mono absolute left-5 top-20 z-10 sm:left-8 md:left-14">(03) — Experience</p>

        <svg viewBox="0 0 1600 200" preserveAspectRatio="none" className="absolute inset-x-0 top-[9svh] h-[16svh] w-full overflow-visible" aria-hidden>
          <path className="fl-path" d="M0,140 C220,20 420,20 640,110 S1040,200 1260,90 S1520,30 1600,70" fill="none" stroke="#f1ece2" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 10" />
          <path className="fl-trail" d="M0,140 C220,20 420,20 640,110 S1040,200 1260,90 S1520,30 1600,70" fill="none" stroke="#ff4b1f" strokeWidth="4" strokeLinecap="round" />
          <g className="fl-rocket">
            <polygon points="-22,-12 22,0 -22,12 -12,0" fill="#f1ece2" />
          </g>
        </svg>

        <div className="fl-track flex h-full w-max items-center gap-[4vw] pl-[6vw] pr-[6vw] pt-24">
          <div className="w-[80vw] shrink-0 md:w-[40vw]">
            <h2 className="font-[family-name:var(--font-instrument)] text-[clamp(4rem,12vw,11rem)] leading-[0.9]">
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="fl-title-line block">Career</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="fl-title-line block italic text-flame">Journey</span>
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-paper/70 md:text-xl">
              A decade of transforming businesses through strategic growth, account management, and AI innovation.
            </p>
            <p className="mono mt-10 text-paper/50">Keep scrolling →</p>
          </div>

          {experiences.map((exp, i) => (
            <article
              key={exp.company + exp.title}
              className={`flex h-[64svh] min-h-[30rem] w-[82vw] shrink-0 overflow-hidden rounded-[2rem] md:w-[46vw] ${skins[i % skins.length]}`}
            >
              <div className="relative flex w-12 shrink-0 items-center justify-center border-r-2 border-dashed border-current/40 md:w-16">
                <span className="mono -rotate-90 whitespace-nowrap">{exp.period}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-6 md:p-9">
                <div className="mono flex items-center justify-between opacity-80">
                  <span>No. {String(i + 1).padStart(2, "0")}</span>
                  <span className="flex items-center gap-2">
                    {exp.current && <span className="h-2 w-2 animate-pulse rounded-full bg-current" />}
                    {exp.current ? "Current" : exp.location}
                  </span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-instrument)] text-[clamp(2.4rem,4.6vw,4.8rem)] italic leading-[0.95]">
                  {exp.company}
                </h3>
                <p className="mt-2 text-base font-semibold md:text-lg">{exp.title}</p>
                <p className="mt-4 text-sm leading-relaxed opacity-85 text-pretty md:text-base">{exp.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  {exp.highlights?.map((h) => (
                    <span key={h} className="mono rounded-full border border-current/50 px-3 py-1.5">
                      {h}
                    </span>
                  ))}
                  {exp.link && (
                    <a href={exp.link} target="_blank" rel="noopener noreferrer" className="mono ml-auto inline-flex items-center gap-1 underline underline-offset-4">
                      Visit <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
