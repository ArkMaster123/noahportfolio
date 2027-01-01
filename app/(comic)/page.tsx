import PickYourSide from "@/components/comic/pick-your-side"
import Skills from "@/components/comic/skills"
import { bookingHref, email, linkedin, mainButton, speakingHref, tiktok } from "@/components/comic/site"

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="rip" aria-hidden="true">
            <i className="rip-left" />
            <i className="rip-right" />
          </div>
          <h1 className="shout hero-title">
            <span>Stop getting</span> <span>boring stuff</span> <span>from AI</span>
          </h1>
          <div className="hero-art">
            <img
              className="hero-noah"
              src="/comic/noah-arms.webp"
              width={496}
              height={1126}
              alt="Comic drawing of Noah with arms folded, not impressed"
              fetchPriority="high"
            />
            <img
              className="hero-robot"
              src="/comic/robot-tired.webp"
              width={560}
              height={698}
              alt="A bored robot slumped in an armchair, looking at a phone"
            />
            <p className="meh shout" aria-hidden="true">
              Meh.
            </p>
          </div>
          <div className="hero-strip">
            <p>I&apos;m Noah. I&apos;ve made 100+ builds in 2 years. Here&apos;s how I work, free.</p>
            <a className="button" href="#skills">
              {mainButton}
            </a>
          </div>
        </section>

        <PickYourSide />
        <Skills />

        <section className="stuck torn" aria-labelledby="stuck-title">
          <img src="/comic/unfinished.webp" width={560} height={664} alt="A worried, half-built web page held up by scaffolding" loading="lazy" />
          <div>
            <h2 className="shout" id="stuck-title">
              Stuck? Talk to me
            </h2>
            <p>Free 30 minutes. Show me what you&apos;re making. We&apos;ll find your next step.</p>
            <a className="button button-quiet" href={bookingHref}>
              Ask for 30 minutes
            </a>
            <p className="small">
              Or email <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
        </section>

        <section className="who torn" aria-labelledby="who-title">
          <div className="who-art">
            <img src="/comic/noah-real.webp" width={638} height={737} alt="Photo of Noah smiling at a SurreyDevs talk" loading="lazy" />
          </div>
          <div>
            <h2 className="shout" id="who-title">
              Not technical? <br />
              Nor was I
            </h2>
            <p>I&apos;m Noah. I taught myself.</p>
            <p>Since then: video games, SaaS, market research, even legal tech.</p>
            <p>I came 3rd in a Cloudflare hackathon.</p>
          </div>
        </section>

        <section className="stage torn" aria-labelledby="stage-title">
          <figure>
            <img
              src="/comic/noah-stage.webp"
              width={900}
              height={875}
              alt="Noah giving a talk beside a screen that reads: Hi, I'm Noah"
              loading="lazy"
            />
            <figcaption>Next.js watch party, London, 2025</figcaption>
          </figure>
          <div>
            <h2 className="shout" id="stage-title">
              Get me on stage
            </h2>
            <p>I give talks about building with AI. In plain words.</p>
            <ul>
              <li>Next.js watch party, London: keynote</li>
              <li>RAION SAIF, Gibraltar: invited leader</li>
              <li>SurreyDevs and Drupal Meetup London: talks</li>
            </ul>
            <a className="button button-quiet" href={speakingHref}>
              Book me to speak
            </a>
            <a className="text-link" href="/speaking">
              See all my talks
            </a>
          </div>
        </section>

        <section className="follow torn" aria-labelledby="follow-title">
          <img src="/comic/noah-point.webp" width={560} height={555} alt="Comic drawing of Noah pointing up" loading="lazy" />
          <div>
            <h2 className="shout" id="follow-title">
              Watch me build
            </h2>
            <p>I show you what broke too.</p>
            <a className="text-link" href={tiktok}>
              Follow @aiarkmaster
            </a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <nav aria-label="More about Noah">
          <a href="/work">Work and CV</a>
          <a href="/speaking">Speaking</a>
          <a href={`mailto:${email}`}>Work with me</a>
          <a href={linkedin}>LinkedIn</a>
        </nav>
      </footer>
    </>
  )
}
