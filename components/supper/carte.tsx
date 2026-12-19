import { ArrowUpRight } from "lucide-react"
import { services, BORN_AND_BRAND } from "./data"

export default function Carte() {
  return (
    <section id="carte" className="py-20 md:py-28">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between md:gap-10">
          <h2 className="f-display text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02]">À la carte</h2>
          <p className="text-smoke md:pb-1 md:text-right md:text-[18px]">Served through Born &amp; Brand.</p>
        </div>

        <dl className="mt-12 grid gap-x-16 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-12">
          {services.map((s) => (
            <div key={s.title} className="border-t border-rule pt-5">
              <dt className="f-display caps text-[clamp(1.2rem,1.8vw,1.42rem)] leading-tight">{s.title}</dt>
              <dd className="mt-2 max-w-[31rem] text-smoke">{s.description}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14">
          <a href={BORN_AND_BRAND} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Explore Born &amp; Brand <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
