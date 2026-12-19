"use client"

import { useEffect, useRef, useState } from "react"
import { animate, createScope, onScroll, stagger, svg, utils, type Scope } from "animejs"
import { guests, type Guest } from "./data"

// Geometry in a 1000 x 1000 viewBox: table at the centre, guests on a ring.
const C = 500
const TABLE_R = 180
const SEAT_R = 390
// Rounded so server and client render identical strings (no hydration mismatch).
const r = (n: number) => Math.round(n * 100) / 100
const seats = guests.map((g, i) => {
  const a = (i / guests.length) * Math.PI * 2 - Math.PI / 2
  const cos = Math.cos(a)
  const sin = Math.sin(a)
  return {
    ...g,
    left: r(50 + (SEAT_R / 10) * cos),
    top: r(50 + (SEAT_R / 10) * sin),
    d: `M${r(C + TABLE_R * cos)},${r(C + TABLE_R * sin)} L${r(C + (SEAT_R - 40) * cos)},${r(C + (SEAT_R - 40) * sin)}`,
  }
})

// Logos are drawn as CSS masks filled with currentColor, so every brand sits in the
// same ink as the table and flips to cloth on the active seat.
// Guests without a logo are set as ticket-cap names, not left as a fallback.
function GuestMark({ guest, plain = false }: { guest: Guest; plain?: boolean }) {
  if (!guest.logos?.length) {
    return <span className={plain ? undefined : "f-ticket caps text-[14px]"}>{guest.name}</span>
  }
  return (
    <span className="flex items-center gap-2">
      {guest.logos.map((l) => (
        <span
          key={l.src}
          aria-hidden
          className="block shrink-0 bg-current"
          style={{
            width: l.w,
            height: l.h,
            WebkitMask: `url(${l.src}) center / contain no-repeat`,
            mask: `url(${l.src}) center / contain no-repeat`,
          }}
        />
      ))}
      <span className={guest.wordmark ? "sr-only" : undefined}>{guest.name}</span>
    </span>
  )
}

export default function Seating() {
  const ref = useRef<HTMLElement>(null)
  const scope = useRef<Scope | null>(null)
  const lines = useRef<Record<number, ReturnType<typeof animate> | undefined>>({})
  const [active, setActive] = useState<number | null>(null)
  const prev = useRef<number | null>(null)

  useEffect(() => {
    scope.current = createScope({
      root: ref,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      utils.set(svg.createDrawable(".seat-hot"), { id: "Seat intros rest", draw: "0 0" })

      if (!self?.matches.reduce) {
        // Everyone at the table connects to the host: the base lines draw in once.
        animate(svg.createDrawable(".seat-line"), {
          id: "Seating lines draw",
          draw: { from: "0 0", to: "0 1" },
          duration: 900,
          ease: "out(3)",
          delay: stagger(60, { from: "first" }),
          autoplay: onScroll({
            id: "Seating lines observer",
            target: ".seat-stage",
            enter: "80% start",
            leave: "start end",
            sync: "play none",
            repeat: false,
          }),
        })
      }

      self?.add("intro", (i: number | null, before: number | null) => {
        const reduce = !!self.matches.reduce
        if (before !== null) {
          // Stop a still-running draw first, so it cannot overwrite the clear and leave the line stuck on.
          lines.current[before]?.cancel()
          if (reduce) {
            svg.createDrawable(`.seat-hot-${before}`)[0].setAttribute("draw", "0 0")
          } else {
            lines.current[before] = animate(svg.createDrawable(`.seat-hot-${before}`), {
              id: "Seat intro clear",
              draw: "0 0",
              duration: 140,
              ease: "out(3)",
            })
          }
        }
        if (i !== null) {
          lines.current[i]?.cancel()
          if (reduce) {
            svg.createDrawable(`.seat-hot-${i}`)[0].setAttribute("draw", "0 1")
          } else {
            lines.current[i] = animate(svg.createDrawable(`.seat-hot-${i}`), {
              id: "Seat intro draw",
              draw: { from: "0 0", to: "0 1" },
              duration: 420,
              ease: "out(4)",
            })
          }
        }
      })
    })
    return () => scope.current?.revert()
  }, [])

  useEffect(() => {
    scope.current?.methods.intro?.(active, prev.current)
    prev.current = active
  }, [active])

  const current = active === null ? null : seats[active]

  return (
    <section id="table" ref={ref} className="border-y border-rule py-20 md:py-28">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="max-w-[54rem]">
          <h2 className="f-display text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02]">Who's been at the table</h2>
          <p className="mt-5 max-w-[38rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-smoke">
            Clients, stages and teams Noah has sat down with.{" "}
            <span className="hidden md:inline">
              Hover or tab through the guests to see how each one knows the host.
            </span>
          </p>
        </div>

        {/* Desktop: the round table */}
        <div className="seat-stage relative mx-auto mt-12 hidden aspect-square w-full max-w-[52rem] md:block">
          <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full" aria-hidden>
            {seats.map((s, i) => (
              <path key={`l${i}`} className="seat-line" d={s.d} fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
            ))}
            {seats.map((s, i) => (
              <path key={`h${i}`} className={`seat-hot seat-hot-${i}`} d={s.d} fill="none" stroke="var(--color-tomato)" strokeWidth="3" strokeLinecap="round" />
            ))}
            <circle cx={C} cy={C} r={TABLE_R} fill="var(--color-linen)" stroke="var(--color-char)" strokeWidth="1.5" />
            <circle cx={C} cy={C} r={TABLE_R - 14} fill="none" stroke="var(--color-rule)" strokeWidth="1" />
          </svg>

          <div
            className="absolute left-1/2 top-1/2 flex w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-2 text-center"
            aria-live="polite"
          >
            {current ? (
              <>
                <p className="f-ticket caps text-[14px] leading-none text-tomato">Host</p>
                <p className="f-display mt-1 text-[clamp(0.95rem,1.5vw,1.2rem)] leading-tight">Noah Santoni</p>
                <span className="my-2.5 block w-8 border-t border-char/30" aria-hidden />
                <p className="f-display text-[clamp(1.05rem,1.9vw,1.4rem)] leading-[1.12]">{current.name}</p>
                <p className="mt-1.5 text-[clamp(0.875rem,1.4vw,0.9375rem)] leading-snug text-smoke">{current.relation}</p>
              </>
            ) : (
              <>
                <p className="f-display text-[clamp(1.25rem,2.2vw,1.8rem)] leading-tight">Noah Santoni</p>
                <p className="f-ticket caps mt-2 text-[14px] leading-none text-tomato">Host</p>
              </>
            )}
          </div>

          {seats.map((s, i) => (
            <button
              key={s.name}
              type="button"
              style={{ left: `${s.left}%`, top: `${s.top}%` }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive((a) => (a === i ? null : a))}
              onFocus={() => setActive(i)}
              onBlur={() => setActive((a) => (a === i ? null : a))}
              aria-label={`${s.name}: ${s.relation}`}
              className={`absolute flex min-h-[48px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 text-[15px] transition-colors duration-[140ms] lg:px-5 ${
                active === i ? "border-char bg-char text-cloth" : "border-char bg-cloth hover:bg-linen"
              }`}
            >
              <GuestMark guest={s} />
            </button>
          ))}
        </div>

        {/* Mobile: the guest list */}
        <ul className="mt-10 md:hidden">
          {seats.map((s) => (
            <li key={s.name} className="border-t border-rule py-3.5 last:border-b">
              <div className="f-display flex min-h-7 items-center text-[20px]">
                <GuestMark guest={s} plain />
              </div>
              <p className="mt-1.5 text-[15px] leading-snug text-smoke">{s.relation}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
