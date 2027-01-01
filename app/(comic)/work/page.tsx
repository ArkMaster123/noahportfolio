import type { Metadata } from "next"
import { bookingHref, email, linkedin } from "@/components/comic/site"

export const metadata: Metadata = {
  title: "Work and CV | Noah Santoni",
  description:
    "Senior Consultant @ Invuse | Founder @ Born & Brand | Transforming businesses with AI, MVPs, and strategic growth solutions.",
}

const stats = [
  { value: "9+", label: "Years experience" },
  { value: "£1.5M", label: "Pipeline built" },
  { value: "£100k+", label: "Revenue (12 months)" },
  { value: "200+", label: "Community members" },
]

const jobs = [
  {
    title: "Senior Consultant",
    company: "Invuse",
    when: "Now",
    where: "part of Inv Group",
    text: "Helping them scale their AI solutions across the British public sector.",
    tags: ["British public sector", "AI solutions"],
    link: "https://invuse.com",
  },
  {
    title: "Head of Growth",
    company: "GroundCtrl",
    when: "Jul 2025 – Oct 2026",
    where: "Remote",
    text: "Built a £1.5M qualified pipeline and closed £100k+ in revenue from a standing start. Conceptualised and negotiated 'Sentinel' (an AI avatar solution) and pioneered 'Vibe Coding as a Service', training the team to ship AI products through prompt-driven development. Client base spanned Market Research firms, US Federal Grant Suppliers, and Defence Contractors (NDAs in place).",
    tags: ["£1.5M pipeline", "£100k+ revenue", "Defence & Federal clients", "Vibe Coding as a Service"],
    link: "https://groundctrl.space",
  },
  {
    title: "Founder & Developer",
    company: "Born & Brand",
    when: "Sept 2024 – Jun 2025",
    where: "London, UK",
    text: "Self-taught development using Claude Code and NextJS to build and ship AI products at pace, scaling to £100k+ revenue within 12 months with 3 contractors across 7+ concurrent projects. Built 'WebMD Clone' (distilling 4 years of clinical knowledge into a custom agentic AI) and flow.legal, a legaltech platform using multi-agent pipelines. Consulting clients included Eli Lilly.",
    tags: ["£100k+ revenue", "Eli Lilly", "WebMD Clone", "flow.legal"],
    link: "https://bornandbrand.com",
  },
  {
    title: "Founder",
    company: "Whataidea Ltd",
    when: "Jun 2023 – Sept 2024",
    where: "Remote",
    text: "Built and sold an AI-powered sales tool, signing enterprise clients including Google, Crowdstrike, and BAE Systems. Product was disrupted by Claude MCPs and native AI tooling; made the deliberate decision to shut down and double down on building with the same technology.",
    tags: ["Google", "Crowdstrike", "BAE Systems"],
    link: "https://whataidea.com",
  },
  {
    title: "Account Manager",
    company: "Euromonitor International",
    when: "Feb 2020 – Sept 2024",
    where: "London, UK",
    text: "Managed 19 global enterprise accounts (PepsiCo, Mondelez, Kellanova) across a £6M portfolio. Achieved 115% renewal rate through strategic account planning and measurable client value delivery.",
    tags: ["19 enterprise accounts", "£6M portfolio", "115% renewal rate"],
  },
  {
    title: "Business Development Manager, Teamsports",
    company: "Pentland Brands",
    when: "Jan 2018 – Jul 2019",
    where: "London, UK",
    text: "Managed a £1M EMEA P&L; negotiated distributor agreements adding £100k annual incremental revenue and drove 80% year-on-year secondary distributor sales growth.",
    tags: ["£1M EMEA P&L", "80% YoY sales growth"],
  },
]

const achievements = [
  { value: "3rd place", name: "Cloudflare Hackathon", text: "MCP for AI Psychosis project" },
  { value: "4th place", name: "Anthropic & Lovable", text: "AI Agents for Trade Industry" },
  { value: "RAION SAIF", name: "Gibraltar invitation", text: "Leading 25 elite global talent" },
  { value: "40%", name: "Efficiency boost", text: "Fintech AI agent swarms" },
  { value: "30%", name: "Cost reduction", text: "Healthcare chatbots" },
  { value: "25%", name: "Avg revenue growth", text: "For 50+ entrepreneurs" },
]

const services = [
  { img: "stopwatch", title: "Rapid MVPs", text: "Transform your idea into a working product in weeks, not months. Validate fast, iterate faster.", cta: "Build with us" },
  { img: "robot-loud", title: "AI Automations", text: "Intelligent chatbots, agent swarms, and workflow automation that actually deliver ROI.", cta: "Automate now" },
  { img: "noah-detective", title: "AI Audits", text: "Comprehensive assessment of your AI readiness with actionable recommendations.", cta: "Get audited" },
  { img: "noah-think", title: "AI Strategy", text: "Predictive analytics and AI implementation roadmaps for businesses of all sizes.", cta: "Strategize" },
  { img: "robot-listen", title: "RFP Generation", text: "AI-powered proposal generation that wins contracts and closes deals faster.", cta: "Win more" },
  { img: "megaphone", title: "Workshops", text: "Interactive sessions including 'When not to use AI' across HR, Manufacturing, and Publishing.", cta: "Book session" },
]

const talks = [
  { kind: "Keynote speaker", title: "Vercel NextJS Conference", text: "WordPress to NextJS Migrations & AI-Powered Development", where: "Virtual / Global. Developer Community" },
  { kind: "Hackathon (3rd place)", title: "Cloudflare Hackathon", text: "MCP for AI Psychosis (3rd Place)", where: "Virtual. Global Developer Community" },
  { kind: "Invited leader", title: "RAION SAIF, Gibraltar", text: "AI Product Development & Vibe Coding", where: "Gibraltar. 25 Elite Global Talents" },
]

const languages = [
  ["English", "Native"],
  ["Spanish", "Professional"],
  ["Italian", "Professional"],
  ["Portuguese", "Working"],
]

export default function Work() {
  return (
    <main>
      <section className="page-top page-work">
        <h1 className="shout page-title">
          <span>AI innovation</span> <span>Growth leadership</span>
        </h1>
        <p>
          Senior Consultant @ Invuse
          <br />
          Founder @ Born &amp; Brand
        </p>
        <img src="/comic/work-noah-proud.webp" width={620} height={780} alt="Comic drawing of Noah proudly holding up a blank page" />
      </section>

      <section className="stats torn" aria-label="Noah in numbers">
        <ul>
          {stats.map((s) => (
            <li key={s.label}>
              <strong className="shout">{s.value}</strong> {s.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="plain torn" id="about">
        <h2 className="shout">Transforming complex AI into real business value. From startups to FTSE 100 companies.</h2>
        <p>
          From enterprise sales to Google and BAE Systems to founding AI companies and keynoting Vercel&apos;s NextJS
          Conference. Nine years of transforming businesses, now building AI products, automations, and growth strategies
          that turn complexity into commercial results.
        </p>
      </section>

      <section className="story jobs torn" id="experience" aria-labelledby="jobs-title">
        <h2 className="shout" id="jobs-title">
          Career journey
        </h2>
        <p>A decade of transforming businesses through strategic growth, account management, and AI innovation.</p>
        <ol>
          {jobs.map((j) => (
            <li key={j.company}>
              <div>
                <span className="shout when">{j.when}</span>
                <h3 className="shout">{j.title}</h3>
                <p className="job-at">
                  {j.link ? <a href={j.link}>{j.company}</a> : j.company}, {j.where}
                </p>
                <p>{j.text}</p>
                <ul className="tags">
                  {j.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wins achievements torn" id="achievements" aria-labelledby="achievements-title">
        <img src="/comic/work-stars.webp" width={620} height={238} alt="Five cheerful stars standing in a row" loading="lazy" />
        <h2 className="shout" id="achievements-title">
          Key achievements
        </h2>
        <p>2025 has been WILD - hackathon wins, speaking engagements, and recognition from sovereign wealth funds.</p>
        <ul>
          {achievements.map((a) => (
            <li key={a.name}>
              <strong className="shout">{a.value}</strong>
              <b>{a.name}</b>
              {a.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="talks services torn" id="services" aria-labelledby="services-title">
        <p className="what-i-do">What I do</p>
        <h2 className="shout" id="services-title">
          Services &amp; expertise
        </h2>
        <ul>
          {services.map((s) => (
            <li key={s.title}>
              <div className="service-art">
                <img src={`/comic/work-${s.img}.webp`} alt="" loading="lazy" />
              </div>
              <div>
                <h3 className="shout">{s.title}</h3>
                <p>{s.text}</p>
                <a className="shout service-link" href={bookingHref}>
                  {s.cta}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <a className="button" href="https://bornandbrand.com">
          Explore Born &amp; Brand
        </a>
      </section>

      <section className="talks engagements torn" id="speaking" aria-labelledby="talks-title">
        <h2 className="shout" id="talks-title">
          Speaking engagements
        </h2>
        <p>
          Recognized as a leading voice in AI innovation, sharing insights with hundreds of industry leaders, enterprise
          clients, and developers worldwide.
        </p>
        <ul>
          {talks.map((t) => (
            <li key={t.title}>
              <div>
                <span className="kind">{t.kind}</span>
                <h3 className="shout">{t.title}</h3>
                <p>{t.text}</p>
                <p className="small">{t.where}</p>
              </div>
            </li>
          ))}
        </ul>
        <p>Available for speaking engagements on AI innovation, business transformation, and cutting-edge technology solutions.</p>
        <a className="button button-quiet" href={`mailto:${email}?subject=Speaking%20at%20our%20event`}>
          Book for your event
        </a>
      </section>

      <section className="plain plain-end connect torn" id="connect">
        <img src="/comic/work-noah-letter.webp" width={380} height={689} alt="Comic drawing of Noah holding out a hand, mid-chat" loading="lazy" />
        <div>
          <h2 className="shout">Let&apos;s connect</h2>
          <p>
            Keen to explore how AI can spice up your business? Let&apos;s chat over a virtual coffee (or a real one, if
            you&apos;re in London!).
          </p>
          <a className="button button-quiet" href={`mailto:${email}`}>
            Get in touch
          </a>
          <p className="connect-links">
            <a href={linkedin}>LinkedIn</a> <a href="https://bornandbrand.com">Born &amp; Brand</a>
          </p>
          <p className="small">London, England, United Kingdom</p>
          <h3 className="shout">Languages</h3>
          <ul className="tags">
            {languages.map(([name, level]) => (
              <li key={name}>
                {name}: {level}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
