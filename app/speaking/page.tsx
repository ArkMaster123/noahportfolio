import type { Metadata } from "next"
import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react"
import {
  BOOK_LABEL,
  EMAIL_GENERAL,
  EMAIL_SPEAKING,
  LINKEDIN,
  BORN_AND_BRAND,
  languages,
} from "@/components/supper/data"
import {
  eventTypeLabels,
  speakingHistory,
  type SpeakingEvent,
} from "@/components/supper/speaking-events"
import PrintButton from "./print-button"

const DESCRIPTION =
  "Noah Santoni speaking at AI conferences, developer meetups, and sovereign wealth fund forums around the world."
const OG_ALT =
  "An evening with Noah Santoni · Connector · Cook · AI & growth speaker, with a photo of Noah on the mic at a London AI event"

export const metadata: Metadata = {
  title: "Speaking | Noah Santoni",
  description: DESCRIPTION,
  openGraph: {
    title: "Speaking | Noah Santoni",
    description: DESCRIPTION,
    url: "/speaking",
    type: "website",
    images: [{ url: "/og/supper-club.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Speaking | Noah Santoni",
    description: DESCRIPTION,
    images: [{ url: "/og/supper-club.png", width: 1200, height: 630, alt: OG_ALT }],
  },
}

function getEvent(id: string): SpeakingEvent {
  const event = speakingHistory.find((e) => e.id === id)
  if (!event) throw new Error(`Missing speaking history entry: ${id}`)
  return event
}

function TypePill({ children }: { children: React.ReactNode }) {
  return (
    <p className="f-ticket caps inline-flex min-h-[30px] items-center rounded-full border border-tomato px-3 text-[14px] leading-none text-tomato print:border-char print:text-char">
      {children}
    </p>
  )
}

function EventMeta({ event, className = "" }: { event: SpeakingEvent; className?: string }) {
  return (
    <div className={`f-ticket text-[14px] leading-[1.7] ${className}`}>
      <p className="text-char">{event.date}</p>
      <p className="text-smoke">
        {event.location} · {event.audience}
      </p>
    </div>
  )
}

function TagList({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul aria-label="Topics" className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="f-ticket rounded-full border border-rule px-3 py-1 text-[14px] leading-none text-smoke print:border-char/40"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}

export default function SpeakingPage() {
  const year = new Date().getFullYear()
  const featured = speakingHistory.filter((e) => e.featured)
  const community = speakingHistory.filter((e) => !e.featured)

  const nextjs = getEvent("nextjs-london")
  const cloudflare = getEvent("cloudflare")
  const vercel = getEvent("vercel-v0")
  const raion = getEvent("gibraltar-saif")

  return (
    <div className="sc bg-cloth text-char print:bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-cloth focus:p-3"
      >
        Skip to the programme
      </a>

      <header className="border-b border-rule bg-cloth print:hidden">
        <div className="mx-auto flex max-w-[84rem] flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2 md:min-h-[72px] md:flex-nowrap md:justify-between md:px-10 md:py-3">
          <Link href="/" className="f-display inline-flex min-h-[44px] items-center text-[21px] leading-none md:text-[24px]">
            Noah Santoni
          </Link>
          <nav
            aria-label="Speaking page"
            className="order-3 w-full border-t border-rule md:order-2 md:ml-auto md:w-auto md:border-0"
          >
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-smoke transition-colors duration-[140ms] hover:text-tomato"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              Back to the evening
            </Link>
          </nav>
          <a href="/#reserve" className="btn btn-primary order-2 ml-auto px-4 text-[15px] sm:px-[1.4rem] sm:text-[16px] md:order-3 md:ml-0">
            {BOOK_LABEL}
          </a>
        </div>
      </header>

      <main id="main">
        <div className="mx-auto hidden max-w-[84rem] items-baseline justify-between gap-4 px-5 pt-6 print:flex print:px-6">
          <p className="f-display text-[22px]">Noah Santoni · Speaking</p>
          <p className="f-ticket text-[13px]">
            {EMAIL_SPEAKING} · noahsantoni.com
          </p>
        </div>

        {/* Hero */}
        <section aria-labelledby="speaking-title" className="border-b border-rule print:border-0">
          <div className="mx-auto grid max-w-[84rem] gap-12 px-5 py-16 md:grid-cols-12 md:gap-10 md:px-10 md:py-24 print:px-6 print:py-4">
            <div className="md:col-span-7">
              <p className="f-ticket caps text-[15px] text-tomato">The full programme</p>
              <h1
                id="speaking-title"
                className="f-display mt-5 text-[clamp(3.8rem,9.5vw,8rem)] leading-[0.95] tracking-[-0.02em] print:text-[3.2rem]"
              >
                On stage
              </h1>
              <div className="mt-6 h-[3px] w-full max-w-[30rem] bg-tomato print:max-w-[16rem]" aria-hidden />
              <p className="mt-7 max-w-[38rem] text-[clamp(1.1rem,1.5vw,1.33rem)] leading-relaxed text-smoke print:text-char">
                From sovereign wealth fund AI forums in Gibraltar to Vercel&apos;s global community. Keynoting,
                presenting, and building in public across AI, developer tooling, and vibe coding.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3 print:hidden">
                <a href="/#reserve" className="btn btn-primary">
                  {BOOK_LABEL}
                </a>
                <PrintButton />
              </div>
            </div>

            <aside aria-label="Speaking at a glance" className="md:col-span-5 md:pl-6 md:pt-4">
              <div className="border-y-2 border-char py-6 md:py-7">
                <p className="f-ticket caps text-[14px] text-tomato">At a glance</p>
                <dl className="mt-5 space-y-4">
                  <div className="flex items-baseline gap-3">
                    <dt className="f-ticket text-[15px]">Engagements</dt>
                    <span className="leader" aria-hidden />
                    <dd className="f-display text-[clamp(2rem,3.2vw,2.6rem)] leading-none tabular-nums">
                      {speakingHistory.length}
                    </dd>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <dt className="f-ticket text-[15px]">Countries</dt>
                    <span className="leader" aria-hidden />
                    <dd className="f-display text-[clamp(2rem,3.2vw,2.6rem)] leading-none tabular-nums">4</dd>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <dt className="f-ticket text-[15px]">Speaking since</dt>
                    <span className="leader" aria-hidden />
                    <dd className="f-display text-[clamp(2rem,3.2vw,2.6rem)] leading-none tabular-nums">2023</dd>
                  </div>
                </dl>
              </div>
              <p className="f-ticket mt-4 text-[14px] leading-relaxed text-smoke">
                Available for keynotes, panels, and workshops.
              </p>
            </aside>
          </div>
        </section>

        {/* Featured engagements */}
        <section id="featured" aria-labelledby="featured-title">
          <div className="mx-auto max-w-[84rem] px-5 py-16 md:px-10 md:py-24 print:px-6 print:py-6">
            <div className="grid gap-5 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="f-ticket caps text-[15px] text-tomato">On the bill</p>
                <h2
                  id="featured-title"
                  className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02] text-balance print:text-[2.2rem]"
                >
                  Featured engagements
                </h2>
              </div>
              <p className="max-w-[22rem] text-smoke md:col-span-4 md:justify-self-end">
                Keynotes, hackathon podiums and invited rooms, with the full story of each.
              </p>
            </div>

            <ol className="mt-12 border-t border-char print:mt-6">
              {/* 01 · Next.js London Watch Party (with stage photo) */}
              <li className="border-b border-char py-10 md:py-14 print:break-inside-avoid print:py-5">
                <article aria-labelledby="talk-nextjs" className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
                  {nextjs.photo && (
                    <figure className="md:col-span-7">
                      <div className="border border-char bg-cloth p-2">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-linen">
                          <Image
                            src={nextjs.photo}
                            alt={nextjs.photoAlt ?? nextjs.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 760px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <figcaption className="f-ticket mt-3 flex flex-wrap justify-between gap-x-4 text-[14px] text-smoke">
                        <span>{nextjs.location}</span>
                        <span>{nextjs.date}</span>
                      </figcaption>
                    </figure>
                  )}
                  <div className="md:col-span-5">
                    <TypePill>{eventTypeLabels[nextjs.type]}</TypePill>
                    <h3 id="talk-nextjs" className="f-display mt-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">
                      {nextjs.title}
                    </h3>
                    <EventMeta event={nextjs} className="mt-5" />
                    <p className="mt-5 leading-relaxed">{nextjs.description}</p>
                    <TagList tags={nextjs.tags} className="mt-6" />
                  </div>
                </article>
              </li>

              {/* 02 · Cloudflare Hackathon (typographic, with result ticket) */}
              <li className="border-b border-char py-10 md:py-14 print:break-inside-avoid print:py-5">
                <article aria-labelledby="talk-cloudflare" className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-8">
                    <TypePill>{eventTypeLabels[cloudflare.type]}</TypePill>
                    <h3
                      id="talk-cloudflare"
                      className="f-display mt-4 text-[clamp(2.4rem,5vw,4rem)] leading-[1.0] tracking-[-0.01em]"
                    >
                      {cloudflare.title}
                    </h3>
                    <EventMeta event={cloudflare} className="mt-5" />
                    <p className="mt-5 max-w-[38rem] text-[clamp(1.1rem,1.5vw,1.33rem)] leading-relaxed">
                      {cloudflare.description}
                    </p>
                    <TagList tags={cloudflare.tags} className="mt-6" />
                  </div>
                  <aside aria-label="Result" className="self-start md:col-span-4 md:mt-2 md:pl-8">
                    <div className="border-y border-char py-5">
                      <p className="f-ticket caps text-[14px] text-smoke">Result</p>
                      <p className="f-display mt-2 text-[clamp(3.5rem,6vw,5rem)] leading-[0.9]">3rd</p>
                      <p className="f-ticket mt-2 text-[15px]">Place · Cloudflare Hackathon</p>
                      <p className="f-ticket mt-1 text-[14px] text-smoke">Project: MCP for AI Psychosis</p>
                    </div>
                  </aside>
                </article>
              </li>

              {/* 03 · Vercel v0 (text left, honest screenshot right) */}
              <li className="border-b border-char py-10 md:py-14 print:break-inside-avoid print:py-5">
                <article aria-labelledby="talk-vercel" className="grid gap-8 md:grid-cols-12 md:items-start md:gap-10">
                  <div className="md:col-span-6">
                    <TypePill>{eventTypeLabels[vercel.type]}</TypePill>
                    <h3 id="talk-vercel" className="f-display mt-4 text-[clamp(1.9rem,3.1vw,2.8rem)] leading-[1.08]">
                      {vercel.title}
                    </h3>
                    <EventMeta event={vercel} className="mt-5" />
                    <p className="mt-5 leading-relaxed">{vercel.description}</p>
                    {vercel.link && (
                      <a
                        href={vercel.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link f-ticket mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
                      >
                        {vercel.linkLabel ?? "vercel.com"}
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      </a>
                    )}
                    <TagList tags={vercel.tags} className="mt-3" />
                  </div>
                  {vercel.photo && (
                    <figure className="md:col-span-6 md:justify-self-end">
                      <div className="w-full max-w-[26rem] border border-char bg-cloth p-2">
                        <div className="relative aspect-[1622/1038] overflow-hidden rounded-[2px] bg-cloth">
                          <Image
                            src={vercel.photo}
                            alt={vercel.photoAlt ?? vercel.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 416px"
                            className="object-cover object-left-top"
                          />
                        </div>
                      </div>
                      <figcaption className="f-ticket mt-3 max-w-[26rem] text-[14px] text-smoke">
                        Vercel community event page · {vercel.date}
                      </figcaption>
                    </figure>
                  )}
                </article>
              </li>

              {/* 04 · RAION SAIF (typographic, meta rail) */}
              <li className="border-b border-char py-10 md:py-14 print:break-inside-avoid print:py-5">
                <article aria-labelledby="talk-raion" className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <TypePill>{eventTypeLabels[raion.type]}</TypePill>
                    <EventMeta event={raion} className="mt-5" />
                    <TagList tags={raion.tags} className="mt-6" />
                  </div>
                  <div className="md:col-span-8">
                    <h3
                      id="talk-raion"
                      className="f-display text-[clamp(2.2rem,4.4vw,3.7rem)] leading-[1.02] tracking-[-0.01em]"
                    >
                      {raion.title}
                    </h3>
                    <p className="mt-5 max-w-[42rem] text-[clamp(1.1rem,1.5vw,1.33rem)] leading-relaxed">
                      {raion.description}
                    </p>
                  </div>
                </article>
              </li>
            </ol>

            <p className="f-ticket mt-6 text-[14px] text-smoke">
              {featured.length} featured engagements · {speakingHistory.length} in the full programme
            </p>
          </div>
        </section>

        {/* Community nights */}
        <section
          id="community"
          aria-labelledby="community-title"
          className="border-t border-rule bg-linen print:border-char print:bg-white"
        >
          <div className="mx-auto max-w-[84rem] px-5 py-16 md:px-10 md:py-24 print:px-6 print:py-6">
            <div className="grid gap-5 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="f-ticket caps text-[15px] text-tomato">Around the table</p>
                <h2
                  id="community-title"
                  className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02] text-balance print:text-[2.2rem]"
                >
                  Community nights
                </h2>
              </div>
              <p className="max-w-[22rem] text-smoke md:col-span-4 md:justify-self-end">
                Meetups and launch nights across London and Surrey, from 2023 to 2025.
              </p>
            </div>

            <ol className="mt-10 border-t border-char print:mt-6">
              {community.map((event) => (
                <li
                  key={event.id}
                  className="grid gap-5 border-b border-char py-7 md:grid-cols-12 md:gap-6 print:break-inside-avoid print:py-4"
                >
                  <div className="f-ticket text-[15px] leading-relaxed md:col-span-2">
                    <p className="text-char">{event.date}</p>
                    <p className="text-smoke">{event.location}</p>
                  </div>
                  <div className={event.photo ? "md:col-span-7" : "md:col-span-10"}>
                    <h3 className="f-display text-[clamp(1.45rem,2.2vw,1.85rem)] leading-[1.15]">{event.title}</h3>
                    <p className="f-ticket mt-2 text-[14px] text-smoke">
                      {event.audience} · {eventTypeLabels[event.type]}
                    </p>
                    <p className="mt-3 max-w-[42rem] leading-relaxed">{event.description}</p>
                    <p className="f-ticket mt-4 text-[14px] text-smoke">{event.tags.join(" · ")}</p>
                  </div>
                  {event.photo && (
                    <figure className="md:col-span-3 md:w-full">
                      <div className="w-48 max-w-full border border-char bg-cloth p-1.5 md:ml-auto md:w-full md:max-w-[13.5rem]">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-cloth">
                          <Image
                            src={event.photo}
                            alt={event.photoAlt ?? event.title}
                            fill
                            sizes="(max-width: 768px) 192px, 216px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </figure>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Reserve */}
        <section
          id="reserve"
          aria-labelledby="reserve-title"
          className="on-evening bg-wine py-16 text-candle md:py-24 print:bg-white print:py-8 print:text-char"
        >
          <div className="mx-auto grid max-w-[84rem] gap-12 px-5 md:grid-cols-12 md:gap-10 md:px-10 print:px-6">
            <div className="md:col-span-7">
              <p className="f-ticket caps text-[15px] text-ember print:text-tomato">Reserve a seat</p>
              <h2
                id="reserve-title"
                className="f-display mt-5 text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] tracking-[-0.02em] print:text-[2.6rem]"
              >
                Book Noah
                <br />
                to speak
              </h2>
              <p className="mt-8 max-w-[34rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-candle/85 print:text-char">
                Keen to explore how AI can spice up your business? Let&apos;s chat over a virtual coffee (or a real one,
                if you&apos;re in London!).
              </p>
              <div className="mt-10 flex flex-wrap gap-3 print:hidden">
                <a href={`mailto:${EMAIL_SPEAKING}?subject=Speaking%20enquiry`} className="btn btn-primary">
                  <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  {BOOK_LABEL}
                </a>
              </div>
            </div>

            <div className="f-ticket text-[15px] md:col-span-5 md:pt-10 print:pt-4">
              <dl className="space-y-4">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="whitespace-nowrap text-candle/75 print:text-smoke">Speaking</dt>
                  <span className="leader" aria-hidden />
                  <dd>
                    <a className="link" href={`mailto:${EMAIL_SPEAKING}`}>
                      {EMAIL_SPEAKING}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="whitespace-nowrap text-candle/75 print:text-smoke">Everything else</dt>
                  <span className="leader" aria-hidden />
                  <dd>
                    <a className="link" href={`mailto:${EMAIL_GENERAL}`}>
                      {EMAIL_GENERAL}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="whitespace-nowrap text-candle/75 print:text-smoke">Studio</dt>
                  <span className="leader" aria-hidden />
                  <dd>
                    <a className="link" href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer">
                      Born &amp; Brand
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="whitespace-nowrap text-candle/75 print:text-smoke">Based in</dt>
                  <span className="leader" aria-hidden />
                  <dd>London, England, United Kingdom</dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="whitespace-nowrap text-candle/75 print:text-smoke">LinkedIn</dt>
                  <span className="leader" aria-hidden />
                  <dd>
                    <a className="link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/noahsantoni
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="caps mt-10 text-[14px] text-ember print:mt-6 print:text-tomato">Spoken at this table</p>
              <ul className="mt-3 space-y-2">
                {languages.map((l) => (
                  <li key={l.lang} className="flex items-baseline gap-3">
                    <span>{l.lang}</span>
                    <span className="leader" aria-hidden />
                    <span className="text-candle/75 print:text-smoke">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="on-evening border-t border-candle/15 bg-wine-deep py-8 text-candle print:border-char print:bg-white print:text-char">
        <div className="mx-auto flex max-w-[84rem] flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between md:px-10 print:px-6">
          <p className="f-ticket text-[14px]">© {year} Noah Santoni · Speaker sheet</p>
          <nav aria-label="Footer" className="f-ticket flex flex-wrap items-center gap-x-5 text-[14px]">
            <Link href="/" className="link inline-flex min-h-[32px] items-center">
              Back to the evening
            </Link>
            <a href={`mailto:${EMAIL_SPEAKING}`} className="link inline-flex min-h-[32px] items-center">
              {EMAIL_SPEAKING}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-[32px] items-center"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
