import type { Metadata } from "next"
import { bookingHref } from "@/components/comic/site"

export const metadata: Metadata = {
  title: "About me | Noah Santoni",
  description: "Got a hard problem? Noah builds the fix with AI, then explains it in plain words.",
}

// Dates come from the CV on /work. Wins without a known date get a word instead.
const wins = [
  { img: "night", tag: "2 years of nights", title: "I learned this after work", text: "Sales job by day. Code and AI every night. Then I quit.", alt: "Noah coding at a small desk late at night" },
  { img: "bigapp", tag: "2023", title: "Google Cloud used my app", text: "So did CrowdStrike and BAE Systems. I built it. I sold it.", alt: "Noah shows a laptop-shaped shop to two giant smiling office towers" },
  { img: "plane", tag: "March 2024", title: "I got flown to Gibraltar", text: "RAION picked 25 people to talk about AI. I was one.", alt: "Noah on plane steps, looking at the Rock of Gibraltar" },
  { img: "brain", tag: "2024", title: "I cloned a doctor's brain", text: "Seriously. 4 years of his know-how, in an AI he can ask.", alt: "A doctor wired up to a glowing brain in a jar" },
  { img: "lab", tag: "2024", title: "Eli Lilly hired me", text: "A drug giant. They could have asked anyone.", alt: "A scientist shakes Noah's hand at a big lab door" },
  { img: "tender", tag: "Underdog", title: "I beat an AWS partner", text: "A legal tech start-up had a big job to give. They picked me.", alt: "Noah and a robot win a tug of war against five men in suits" },
  { img: "blocks", tag: "Partner", title: "Flowise made me a partner", text: "They make a tool for building AI helpers. It opened doors.", alt: "Noah and a robot click giant blocks together" },
  { img: "stage", tag: "2025", title: "Vercel gave me the mic", text: "A company worth billions. I made the hard bits easy.", alt: "Noah on stage in front of a happy crowd" },
  { img: "care", tag: "My own", title: "I grew a care home start-up", text: "I don't just build other people's ideas. I back mine.", alt: "Noah waters a cosy house that grows like a plant" },
]

export default function About() {
  return (
    <main>
      <section className="page-top page-about">
        <h1 className="shout page-title">About me</h1>
        <img src="/comic/noah-real.webp" width={638} height={737} alt="Photo of Noah smiling at a SurreyDevs talk" />
      </section>

      <section className="plain torn">
        <p className="lead">Got a hard problem? Good. I build the fix. Then I explain it so everyone gets it.</p>
      </section>

      <section className="story wins-line torn" aria-labelledby="story-title">
        <h2 className="shout" id="story-title">
          Hard things I made work
        </h2>
        <ol className="zigzag">
          {wins.map((w) => (
            <li key={w.img}>
              <img src={`/comic/win-${w.img}.webp`} width={960} height={720} alt={w.alt} loading="lazy" />
              <div>
                <span className="shout when">{w.tag}</span>
                <h3 className="shout">{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wins torn" aria-labelledby="wins-title">
        <h2 className="shout" id="wins-title">
          And still going
        </h2>
        <ul>
          <li>
            <strong className="shout">100+</strong> builds in 2 years
          </li>
          <li>
            <strong className="shout">3rd</strong> Cloudflare hackathon
          </li>
          <li>
            <strong className="shout">4th</strong> Anthropic and Lovable hackathon
          </li>
        </ul>
        <a className="text-link" href="/work">
          See my full CV
        </a>
      </section>

      <section className="plain plain-end torn">
        <h2 className="shout">Your turn</h2>
        <p>What are you stuck on? Free 30 minutes. You leave with your next step.</p>
        <a className="button button-quiet" href={bookingHref}>
          Book my 30 minutes
        </a>
      </section>
    </main>
  )
}
