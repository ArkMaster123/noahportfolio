import Image from "next/image"
import { speakingEngagements, services, photos, EMAIL_SPEAKING } from "./data"

const courses = ["To start", "Main", "To finish"]

export default function Menu() {
  const workshops = services.find((s) => s.title === "Workshops")
  return (
    <section id="menu" className="bg-linen py-24 md:py-36">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="mx-auto max-w-[46rem] border border-char bg-cloth p-2">
          <div className="border border-char px-6 py-12 text-center md:px-14 md:py-16">
            <p className="f-ticket caps text-[15px] text-tomato">Speaking engagements</p>
            <h2 className="f-display caps mt-4 text-[clamp(2.2rem,5vw,3.35rem)] leading-tight">Tonight's menu</h2>
            <p className="mx-auto mt-5 max-w-[32rem] text-smoke">
              Recognized as a leading voice in AI innovation, sharing insights with hundreds of industry leaders,
              enterprise clients, and developers worldwide.
            </p>

            <ol className="mt-12 space-y-11 text-left">
              {speakingEngagements.map((e, i) => (
                <li key={e.event}>
                  <p className="f-ticket caps text-center text-[14px] text-smoke">{courses[i]}</p>
                  <div className="mt-3 flex items-baseline gap-3">
                    <h3 className="f-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight">{e.event}</h3>
                    <span className="leader" aria-hidden />
                    <span className="f-ticket shrink-0 text-[15px] text-tomato">{e.type}</span>
                  </div>
                  <p className="mt-2">{e.topic}</p>
                  <p className="f-ticket mt-1 text-[14px] text-smoke">
                    {e.venue} · {e.audience}
                  </p>
                </li>
              ))}
            </ol>

            {workshops && (
              <div className="mt-12 border-t border-rule pt-8">
                <p className="f-ticket caps text-[14px] text-smoke">Also served</p>
                <p className="mt-2">{workshops.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-[46rem] flex-col items-center gap-5 text-center">
          <p className="max-w-[34rem] text-smoke">
            Available for speaking engagements on AI innovation, business transformation, and cutting-edge technology
            solutions.
          </p>
          <a href={`mailto:${EMAIL_SPEAKING}`} className="btn btn-primary">
            Book for your event
          </a>
        </div>

        <div className="mt-24">
          <p className="f-ticket caps text-[14px] text-smoke">From the floor</p>
          <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scroll-padding-inline:1.25rem] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
            {photos.map((src) => (
              <li key={src} className="w-[70vw] shrink-0 snap-start md:w-auto">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-char bg-cloth">
                  <Image src={src} alt="Noah Santoni at an AI and developer event" fill sizes="(max-width: 768px) 70vw, 18vw" className="object-cover" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
