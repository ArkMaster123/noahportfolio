import PickYourSide from "@/components/comic/pick-your-side"

export default function Home() {
  return (
    <main>
      <section className="hero">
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
          <p>I&apos;m Noah. I&apos;m self-taught. Here are 3 prompts I used to build a website.</p>
          <a className="button" href="#prompts">
            Get my 3 prompts
          </a>
        </div>
      </section>

      <PickYourSide />

      {/* Stage 2 puts the real prompts here. */}
      <section className="prompts" id="prompts" tabIndex={-1}>
        <h2 className="shout">The 3 prompts</h2>
        <p>They go here next.</p>
      </section>
    </main>
  )
}
