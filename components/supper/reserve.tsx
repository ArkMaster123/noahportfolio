import { ArrowUpRight, Mail } from "lucide-react"
import { languages, EMAIL_SPEAKING, EMAIL_GENERAL, LINKEDIN, BORN_AND_BRAND } from "./data"

export default function Reserve() {
  return (
    <>
      <section id="reserve" className="on-evening bg-wine py-24 text-candle md:py-36">
        <div className="mx-auto grid max-w-[84rem] gap-14 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="f-ticket caps text-[15px] text-ember">Reserve a seat</p>
            <h2 className="f-display mt-5 text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] tracking-[-0.02em]">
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
                <Mail className="h-4 w-4" strokeWidth={1.5} /> Email to book
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                LinkedIn <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="f-ticket text-[15px] md:col-span-5 md:pt-10">
            <dl className="space-y-4">
              <div className="flex items-baseline gap-3">
                <dt className="text-candle/75">Speaking</dt>
                <span className="leader" aria-hidden />
                <dd>
                  <a className="link" href={`mailto:${EMAIL_SPEAKING}`}>{EMAIL_SPEAKING}</a>
                </dd>
              </div>
              <div className="flex items-baseline gap-3">
                <dt className="text-candle/75">Everything else</dt>
                <span className="leader" aria-hidden />
                <dd>
                  <a className="link" href={`mailto:${EMAIL_GENERAL}`}>{EMAIL_GENERAL}</a>
                </dd>
              </div>
              <div className="flex items-baseline gap-3">
                <dt className="text-candle/75">Studio</dt>
                <span className="leader" aria-hidden />
                <dd>
                  <a className="link" href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer">Born &amp; Brand</a>
                </dd>
              </div>
              <div className="flex items-baseline gap-3">
                <dt className="text-candle/75">Based in</dt>
                <span className="leader" aria-hidden />
                <dd>London, England, United Kingdom</dd>
              </div>
            </dl>

            <p className="caps mt-12 text-[14px] text-ember">Spoken at this table</p>
            <ul className="mt-3 space-y-2">
              {languages.map((l) => (
                <li key={l.lang} className="flex items-baseline gap-3">
                  <span>{l.lang}</span>
                  <span className="leader" aria-hidden />
                  <span className="text-candle/75">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="on-evening bg-wine-deep py-12 text-candle">
        <div className="mx-auto flex max-w-[84rem] flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="f-display text-[30px]">Noah Santoni</p>
            <p className="mt-2 text-[15px] text-candle/75">
              Head of Growth @ GroundCtrl · Founder @ Born &amp; Brand · AI Innovation &amp; Business Growth
            </p>
          </div>
          <div className="f-ticket text-[14px] text-candle/75 md:text-right">
            <p>© 2025 Noah Santoni. All rights reserved.</p>
            <p>Built with passion in London</p>
          </div>
        </div>
      </footer>
    </>
  )
}
