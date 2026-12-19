import Image from "next/image"
import { speakingEngagements, photos, BOOK_LABEL, SPEAKING_SHEET_HREF } from "./data"

export default function Menu() {
  return (
    <section id="menu" className="bg-linen py-20 md:py-28">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="mx-auto max-w-[46rem] border border-char bg-cloth p-2">
          <div className="border border-char px-5 py-9 text-center sm:px-8 md:px-14 md:py-11">
            <p className="f-ticket caps text-[15px] text-tomato">Speaking engagements</p>
            <h2 className="f-display caps mt-3 text-[clamp(2.2rem,5vw,3.35rem)] leading-tight">Tonight's menu</h2>
            <p className="mx-auto mt-4 max-w-[32rem] text-smoke">
              Recognized as a leading voice in AI innovation, sharing insights with hundreds of industry leaders,
              enterprise clients, and developers worldwide.
            </p>

            <ol className="mt-8 space-y-7 text-left md:mt-9 md:space-y-8">
              {speakingEngagements.map((e) => (
                <li key={e.event}>
                  <p className="f-ticket caps text-center text-[14px] text-smoke">{e.course}</p>
                  <div className="mt-2.5 sm:flex sm:items-baseline sm:gap-3">
                    <h3 className="f-display text-[clamp(1.35rem,2.6vw,1.9rem)] leading-tight">{e.event}</h3>
                    <span className="leader hidden sm:block" aria-hidden />
                    <p className="f-ticket mt-1.5 text-[15px] text-tomato sm:mt-0 sm:shrink-0">{e.type}</p>
                  </div>
                  <p className="mt-2">{e.topic}</p>
                  <p className="f-ticket mt-1.5 text-[14px] text-smoke">
                    {e.date} · {e.venue} · {e.audience}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-[46rem] flex-col items-center text-center">
          <p className="max-w-[34rem] text-smoke">
            Available for speaking engagements on AI innovation, business transformation, and cutting-edge technology
            solutions.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <a href="#reserve" className="btn btn-primary">
              {BOOK_LABEL}
            </a>
            <a href={SPEAKING_SHEET_HREF} className="f-ticket link text-[15px] text-tomato">
              See the full speaking history
            </a>
          </div>
        </div>

        <div className="mt-12 md:mt-14">
          <h3 className="f-display text-[clamp(1.35rem,2.2vw,1.75rem)] leading-tight">From the floor</h3>
          <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scroll-padding-inline:1.25rem] md:mx-0 md:mt-5 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6">
            {photos.map((p) => (
              <li key={p.src} className="w-[72vw] max-w-[20rem] shrink-0 snap-start md:w-auto md:max-w-none">
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-char bg-cloth">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 767px) 72vw, (max-width: 1279px) 24vw, 300px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5">
                    <p className="f-ticket text-[15px] leading-snug md:min-h-[2.75em]">
                      {p.event} <span className="whitespace-nowrap text-tomato">· {p.role}</span>
                    </p>
                    <p className="f-ticket mt-0.5 text-[14px] text-smoke">{p.meta}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
