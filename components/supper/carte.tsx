import { ArrowUpRight } from "lucide-react"
import { services, BORN_AND_BRAND } from "./data"

export default function Carte() {
  return (
    <section id="carte" className="py-24 md:py-36">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="f-ticket caps text-[15px] text-tomato">Services &amp; expertise</p>
            <h2 className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02] text-balance">À la carte</h2>
          </div>
          <p className="text-smoke md:col-span-4">Served through Born &amp; Brand.</p>
        </div>

        <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.title}>
              <div className="flex items-baseline gap-3">
                <h3 className="f-display caps text-[clamp(1.2rem,1.8vw,1.42rem)]">{s.title}</h3>
                <span className="leader" aria-hidden />
                <a href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer" className="f-ticket link shrink-0 text-[15px] text-tomato">
                  {s.cta}
                </a>
              </div>
              <p className="mt-2 max-w-[30rem] text-smoke">{s.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <a href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Explore Born &amp; Brand <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
