import { readFileSync } from "node:fs"
import { join } from "node:path"
import CopySkill from "./copy-skill"

const skills = [
  {
    id: "plan-my-website",
    name: "Plan my website",
    line: "It works out what your visitor wants. Then it plans the page.",
    img: { src: "/comic/noah-page.webp", width: 440, height: 537, alt: "Noah holding up a blank web page" },
  },
  {
    id: "tough-customer",
    name: "Tough customer",
    line: "It picks your page apart. Then it fixes the worst 3 things.",
    img: { src: "/comic/robot-fake.webp", width: 440, height: 605, alt: "A robot dressed up as a customer in a wig and coat" },
  },
  {
    id: "find-what-broke",
    name: "Find what broke",
    line: "It uses your app or game like a real person. Then it shows you what broke.",
    img: { src: "/comic/robot-fix.webp", width: 520, height: 571, alt: "A cheerful robot holding a giant spanner" },
  },
]

// The page is static, so the files are read once, at build time. skills/ is the only copy of the words.
const read = (id: string) => readFileSync(join(process.cwd(), "skills", id, "SKILL.md"), "utf8")

export default function Skills() {
  return (
    <section className="skills torn" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 className="shout" id="skills-title">
        3 free skills
      </h2>
      <p className="skills-intro">A skill tells your AI how to work. Copy one. Paste it in. Say what you&apos;re making.</p>
      <ul className="skill-list">
        {skills.map((s) => {
          const text = read(s.id)
          return (
            <li key={s.id} className={`skill skill-${s.id}`}>
              <div className="skill-art">
                <img {...s.img} loading="lazy" />
              </div>
              <div className="skill-words">
                <h3 className="shout">{s.name}</h3>
                <p>{s.line}</p>
                <CopySkill name={s.name} text={text} />
                <details>
                  <summary>Read it first</summary>
                  <pre tabIndex={0} aria-label={`The ${s.name} skill`}>
                    {text}
                  </pre>
                  <a href={`/skills/${s.id}.zip`} download>
                    Download for Claude
                  </a>
                </details>
              </div>
            </li>
          )
        })}
      </ul>
      <details className="how">
        <summary>How do I use a skill?</summary>
        <p>
          <strong>Any AI chat:</strong> copy it, paste it, then say what you&apos;re making.
        </p>
        <p>
          <strong>Claude:</strong> download it. Open Plugins, tap Add, then Upload plugin. Claude keeps it for next time.
          It works on the free plan too. File creation must be on in Settings.
        </p>
      </details>
      <figure className="result">
        <p className="shout">
          <s>292 words</s> <strong>135 words</strong>
        </p>
        <figcaption>I ran Tough customer on a real procurement company&apos;s home page. Same offer. Less than half the words.</figcaption>
      </figure>
    </section>
  )
}
