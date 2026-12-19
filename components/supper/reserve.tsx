import { ArrowUpRight, Mail } from "lucide-react"
import {
  languages,
  BOOK_LABEL,
  EMAIL_SPEAKING,
  EMAIL_GENERAL,
  LINKEDIN,
  BORN_AND_BRAND,
  SPEAKING_SHEET_HREF,
} from "./data"

export default function Reserve() {
  const year = new Date().getFullYear()

  return (
    <>
      <section id="reserve" className="on-evening bg-wine py-20 text-candle md:py-28">
        <div className="mx-auto grid max-w-[84rem] gap-14 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6 xl:col-span-7">
            <h2 className="f-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] tracking-[-0.02em]">
              Book Noah
              <br />
              to speak
            </h2>
            <p className="mt-8 max-w-[34rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-candle/85">
              Keen to explore how AI can spice up your business? Let's chat over a virtual coffee (or a real one, if
              you're in London!).
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL_SPEAKING}?subject=Speaking%20enquiry`} className="btn btn-primary">
                <Mail className="h-4 w-4" strokeWidth={1.5} /> {BOOK_LABEL}
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                LinkedIn <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="f-ticket text-[15px] lg:col-span-6 lg:pt-10 xl:col-span-5">
            <dl className="space-y-3 sm:space-y-4">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <dt className="text-[14px] text-candle/75 sm:text-[15px] sm:whitespace-nowrap">Speaking</dt>
                <span className="leader hidden sm:block" aria-hidden />
                <dd>
                  <a className="link" href={`mailto:${EMAIL_SPEAKING}`}>{EMAIL_SPEAKING}</a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <dt className="text-[14px] text-candle/75 sm:text-[15px] sm:whitespace-nowrap">Everything else</dt>
                <span className="leader hidden sm:block" aria-hidden />
                <dd>
                  <a className="link" href={`mailto:${EMAIL_GENERAL}`}>{EMAIL_GENERAL}</a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <dt className="text-[14px] text-candle/75 sm:text-[15px] sm:whitespace-nowrap">Studio</dt>
                <span className="leader hidden sm:block" aria-hidden />
                <dd>
                  <a className="link" href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer">Born &amp; Brand</a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <dt className="text-[14px] text-candle/75 sm:text-[15px] sm:whitespace-nowrap">Based in</dt>
                <span className="leader hidden sm:block" aria-hidden />
                <dd>London, England, United Kingdom</dd>
              </div>
            </dl>

            <p className="f-ticket caps mt-12 text-[14px] text-ember">Spoken at this table</p>
            <ul className="mt-3 space-y-3 sm:space-y-2">
              {languages.map((l) => (
                <li key={l.lang} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span>{l.lang}</span>
                  <span className="leader hidden sm:block" aria-hidden />
                  <span className="text-candle/75">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="on-evening bg-wine-deep py-10 text-candle md:py-12">
        <div className="mx-auto flex max-w-[84rem] flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:gap-8 md:px-10">
          <div>
            <p className="f-display text-[30px]">Noah Santoni</p>
            <p className="mt-2 text-[15px] text-candle/75">
              Head of Growth @ GroundCtrl · Founder @ Born &amp; Brand · AI Innovation &amp; Business Growth
            </p>
          </div>
          <div className="f-ticket text-[14px] text-candle/75 md:text-right">
            <p className="text-candle">
              <a href={SPEAKING_SHEET_HREF} className="link">
                Full speaking history
              </a>
            </p>
            <p className="mt-1">© {year} Noah Santoni. All rights reserved.</p>
            <p>Built with passion in London</p>
          </div>
        </div>
      </footer>
    </>
  )
}
