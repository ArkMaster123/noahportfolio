import type { Metadata } from "next"
import { speakingHref } from "@/components/comic/site"

export const metadata: Metadata = {
  title: "Speaking | Noah Santoni",
  description: "Noah Santoni gives talks about building with AI, in plain words. Keynotes, panels and workshops.",
}

const talks = [
  {
    title: "Next.js London watch party",
    kind: "Keynote",
    when: "22 October 2025, London",
    text: "How we use AI to build first versions and move old websites to new tech.",
    img: { src: "/comic/noah-stage.webp", width: 900, height: 875, alt: "Noah on stage at the Next.js London watch party" },
  },
  {
    title: "How v0 became my chief prototype officer",
    kind: "Invited by Vercel",
    when: "6 March 2025, online",
    text: "Vercel asked me to share how I use v0 to try ideas fast.",
    img: { src: "/comic/talk-v0.webp", width: 800, height: 511, alt: "Vercel's post about Noah's v0 talk" },
  },
  {
    title: "Replit, Windsurf and Cursor",
    kind: "Lightning AI",
    when: "2025, London",
    text: "How to build real products with AI coding tools.",
    img: { src: "/comic/talk-lightning.webp", width: 800, height: 591, alt: "Noah speaking to a Lightning AI crowd in London" },
  },
  {
    title: "Build a chatbot for less than a coffee",
    kind: "SurreyDevs",
    when: "25 January 2024, Surrey",
    text: "How to make your own chatbot with free, open tools.",
    img: { src: "/comic/talk-surrey.webp", width: 800, height: 592, alt: "Noah with two SurreyDevs organisers" },
  },
  {
    title: "Chatbots that help your visitors",
    kind: "Drupal Meetup London",
    when: "20 February 2024, London",
    text: "How to add a helpful chatbot to a website.",
    img: { src: "/comic/talk-drupal.webp", width: 800, height: 432, alt: "Noah with the Drupal Meetup London group" },
  },
  {
    title: "RAION Sovereign AI Forum",
    kind: "Invited leader",
    when: "24 to 26 March 2024, Gibraltar",
    text: "One of 25 people from AI, business, defence and government.",
  },
  {
    title: "Futures Forum launch",
    kind: "AI meetup",
    when: "21 November 2023, London",
    text: "I joined the talks at the first one.",
  },
]

export default function Speaking() {
  return (
    <main>
      <section className="page-top page-speaking">
        <h1 className="shout page-title">Get me on stage</h1>
        <p>I talk about building with AI. In plain words. Keynotes, panels and workshops.</p>
        <a className="button" href={speakingHref}>
          Book me to speak
        </a>
      </section>

      <section className="talks torn" aria-labelledby="talks-title">
        <h2 className="shout" id="talks-title">
          My talks
        </h2>
        <ul>
          {talks.map((t) => (
            <li key={t.title}>
              {t.img && <img {...t.img} loading="lazy" />}
              <div>
                <p className="kind">{t.kind}</p>
                <h3 className="shout">{t.title}</h3>
                <p className="small">{t.when}</p>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="plain plain-end ask torn">
        <h2 className="shout">Got an event?</h2>
        <p>Tell me the date, the place and who&apos;s coming.</p>
        <a className="button" href={speakingHref}>
          Book me to speak
        </a>
      </section>
    </main>
  )
}
