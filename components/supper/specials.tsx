import { achievements } from "./data"

export default function Specials() {
  return (
    <section id="specials" className="bg-linen py-24 md:py-36">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="f-ticket caps text-[15px] text-tomato">Key achievements</p>
            <h2 className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02] text-balance">House specials</h2>
          </div>
          <p className="text-smoke md:col-span-4">
            2025 has been WILD - hackathon wins, speaking engagements, and recognition from sovereign wealth funds.
          </p>
        </div>

        <ul className="mt-14 grid border-t border-char md:grid-cols-2">
          {achievements.map((a, i) => (
            <li
              key={a.title + a.subtitle}
              className={`grid grid-cols-[minmax(0,9.5rem)_1fr] items-baseline gap-6 border-b border-char py-8 md:py-10 ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}
            >
              <p className="f-display text-[clamp(2rem,3.6vw,3rem)] leading-none tabular-nums">{a.title}</p>
              <div>
                <p className="f-ticket caps text-[15px]">{a.subtitle}</p>
                <p className="mt-1 text-smoke">{a.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
