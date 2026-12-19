import { achievements } from "./data"

export default function Specials() {
  const { awards, results } = achievements

  return (
    <section id="specials" className="on-evening bg-wine py-20 text-candle md:py-28">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10 xl:gap-14">
          <h2 className="f-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-candle">
            House specials
          </h2>
          <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-candle/80 lg:mt-0 lg:max-w-[20rem] lg:shrink-0 lg:border-l lg:border-ember/70 lg:pl-5 xl:max-w-[25rem]">
            It has been WILD - hackathon wins, speaking engagements, and recognition from sovereign wealth funds.
          </p>
        </div>

        <div className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="f-ticket caps flex items-center gap-3 text-[14px] text-ember">
              Awards
              <span className="h-px flex-1 bg-ember/40" aria-hidden />
            </p>
            <ul className="mt-4 border-t border-candle/25">
              {awards.map((a) => (
                <li key={a.title + a.subtitle} className="border-b border-candle/15 py-7">
                  <h3 className="f-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[0.95] text-candle">
                    {a.title}
                  </h3>
                  <p className="f-ticket caps mt-2.5 text-[14px] text-ember">{a.subtitle}</p>
                  <p className="mt-1 text-[17px] text-candle/80">{a.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-candle/15 lg:pl-12 xl:col-span-5 xl:pl-16">
            <p className="f-ticket caps flex items-center gap-3 text-[14px] text-ember">
              Results
              <span className="h-px flex-1 bg-ember/40" aria-hidden />
            </p>
            <ul className="mt-4 border-t border-candle/25">
              {results.map((r) => (
                <li
                  key={r.title + r.subtitle}
                  className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-candle/15 py-6"
                >
                  <p className="f-display text-[clamp(3rem,5vw,4.5rem)] leading-[0.85] tabular-nums text-ember">
                    {r.title}
                  </p>
                  <div>
                    <p className="f-ticket caps text-[14px] text-candle">{r.subtitle}</p>
                    <p className="mt-1 text-[17px] text-candle/80">{r.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
