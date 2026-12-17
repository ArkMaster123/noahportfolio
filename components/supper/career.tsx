"use client"

import { useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import { experiences } from "./data"

export default function Career() {
  const [open, setOpen] = useState(0)
  return (
    <section id="career" className="py-24 md:py-36">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="f-ticket caps text-[15px] text-tomato">Career</p>
            <h2 className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02] text-balance">Kitchens I've worked in</h2>
          </div>
          <p className="text-smoke md:col-span-4">
            A decade of transforming businesses through strategic growth, account management, and AI innovation.
          </p>
        </div>

        <ul className="mt-14 border-b border-char">
          {experiences.map((exp, i) => {
            const isOpen = open === i
            const panel = `career-panel-${i}`
            return (
              <li key={exp.company + exp.title} className="border-t border-char">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 text-left md:grid-cols-[13rem_1fr_auto] md:py-9"
                >
                  <span className="f-ticket col-span-2 text-[15px] tabular-nums text-smoke md:col-span-1">
                    {exp.period}
                    {exp.current && <span className="ml-3 text-tomato">Now</span>}
                  </span>
                  <span>
                    <span className="f-display block text-[clamp(1.7rem,3.2vw,2.5rem)] leading-tight transition-colors duration-[140ms] group-hover:text-tomato">
                      {exp.company}
                    </span>
                    <span className="mt-1 block text-smoke">{exp.title}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-char transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen ? "rotate-45 bg-char text-cloth" : ""
                    }`}
                  >
                    <Plus className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </button>
                <div
                  id={panel}
                  className={`grid transition-[grid-template-rows] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="max-w-[44rem] pb-9 md:ml-[13rem] md:pl-6">
                      <p className="leading-relaxed">{exp.description}</p>
                      {exp.highlights && (
                        <p className="f-ticket mt-4 text-[15px] text-smoke">{exp.highlights.join(" · ")}</p>
                      )}
                      <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-smoke">
                        <span>{exp.location}</span>
                        {exp.link && (
                          <a href={exp.link} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-char">
                            {exp.link.replace("https://", "")} <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                          </a>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
