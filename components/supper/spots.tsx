import { MapPin } from "lucide-react"
import { spots } from "./data"

const maps = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place} London`)}`

export default function Spots() {
  return (
    <section id="spots" className="border-t border-rule bg-linen py-24 md:py-36">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="f-ticket caps text-[15px] text-tomato">Off the clock</p>
          <h2 className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.47rem)] leading-[1.02]">Where I eat</h2>
          <p className="mt-6 max-w-[26rem] text-smoke">
            Cooking since I was 13, and always hunting for the next great food spot. These are my London go-tos.
          </p>
        </div>
        <ul className="md:col-span-7 md:pt-4">
          {spots.map((s) => (
            <li key={s.dish} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-char py-6 first:border-t">
              <span className="f-display caps text-[clamp(1.2rem,1.8vw,1.42rem)]">{s.dish}</span>
              <span className="leader" aria-hidden />
              <span className="flex flex-wrap gap-x-2">
                {s.places.map((p, i) => (
                  <span key={p} className="inline-flex items-baseline gap-2">
                    {i > 0 && <span className="text-smoke">or</span>}
                    <a href={maps(p)} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[17px]">
                      <MapPin className="h-4 w-4 translate-y-[2px] text-tomato" strokeWidth={1.5} aria-hidden />
                      {p}
                    </a>
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
