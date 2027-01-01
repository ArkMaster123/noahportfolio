import type { Metadata } from "next"
import { bookingHref } from "@/components/comic/site"

export const metadata: Metadata = {
  title: "About me | Noah Santoni",
  description: "I'm Noah. I sold things for years, then taught myself to build with AI.",
}

// Facts come from the CV on /work.
const story = [
  { when: "2018", what: "I sold sports kit", text: "Pentland Brands, in team sports. I ran a £1M area." },
  { when: "2020", what: "I looked after big names", text: "PepsiCo, Mondelez and Kellanova, at Euromonitor." },
  { when: "2023", what: "I built my first AI tool", text: "Google, Crowdstrike and BAE Systems signed up. Then AI moved on, so I shut it down." },
  { when: "2024", what: "I taught myself to code with AI", text: "I started Born & Brand. £100k+ in 12 months. I built flow.legal, a legal tech tool." },
  { when: "Now", what: "I help businesses build with AI", text: "I'm Head of Growth at GroundCtrl. And I make games." },
]

export default function About() {
  return (
    <main>
      <section className="page-top page-about">
        <h1 className="shout page-title">About me</h1>
        <img src="/comic/noah-real.webp" width={638} height={737} alt="Photo of Noah smiling at a SurreyDevs talk" />
      </section>

      <section className="plain torn">
        <p className="lead">I&apos;m Noah. I wasn&apos;t technical. I sold things for years. Then I taught myself to build.</p>
        <p>100+ builds in 2 years: video games, SaaS, market research, even legal tech.</p>
      </section>

      <section className="story torn" aria-labelledby="story-title">
        <h2 className="shout" id="story-title">
          How I got here
        </h2>
        <ol>
          {story.map((s) => (
            <li key={s.when}>
              <span className="shout when">{s.when}</span>
              <h3 className="shout">{s.what}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wins torn" aria-labelledby="wins-title">
        <h2 className="shout" id="wins-title">
          Good days
        </h2>
        <ul>
          <li>
            <strong className="shout">3rd</strong> Cloudflare hackathon
          </li>
          <li>
            <strong className="shout">4th</strong> Anthropic and Lovable hackathon
          </li>
          <li>
            <strong className="shout">1 of 25</strong> invited to the RAION AI forum in Gibraltar
          </li>
        </ul>
        <a className="text-link" href="/work">
          See my full CV
        </a>
      </section>

      <section className="plain plain-end torn">
        <h2 className="shout">Stuck? Talk to me</h2>
        <p>Free 30 minutes. We&apos;ll find your next step.</p>
        <a className="button button-quiet" href={bookingHref}>
          Ask for 30 minutes
        </a>
      </section>
    </main>
  )
}
