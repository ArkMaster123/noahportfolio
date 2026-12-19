// All homepage copy and content. Real copy only; nothing invented.

export interface Experience {
  title: string
  company: string
  period: string
  location: string
  description: string
  highlights?: string[]
  link?: string
  current?: boolean
}

export const experiences: Experience[] = [
  {
    title: "Head of Growth",
    company: "GroundCtrl",
    period: "Jul 2025 – Present",
    location: "Remote",
    description:
      "Built a £1.5M qualified pipeline and closed £100k+ in revenue from a standing start. Conceptualised and negotiated 'Sentinel' (an AI avatar solution) and pioneered 'Vibe Coding as a Service', training the team to ship AI products through prompt-driven development. Client base spans Market Research firms, US Federal Grant Suppliers, and Defence Contractors (NDAs in place).",
    highlights: ["£1.5M pipeline", "£100k+ revenue", "Defence & Federal clients", "Vibe Coding as a Service"],
    link: "https://groundctrl.space",
    current: true,
  },
  {
    title: "Founder & Developer",
    company: "Born & Brand",
    period: "Sept 2024 – Jun 2025",
    location: "London, UK",
    description:
      "Self-taught development using Claude Code and NextJS to build and ship AI products at pace, scaling to £100k+ revenue within 12 months with 3 contractors across 7+ concurrent projects. Built 'WebMD Clone' (distilling 4 years of clinical knowledge into a custom agentic AI) and flow.legal, a legaltech platform using multi-agent pipelines. Consulting clients included Eli Lilly.",
    highlights: ["£100k+ revenue", "Eli Lilly", "WebMD Clone", "flow.legal"],
    link: "https://bornandbrand.com",
  },
  {
    title: "Founder",
    company: "Whataidea Ltd",
    period: "Jun 2023 – Sept 2024",
    location: "Remote",
    description:
      "Built and sold an AI-powered sales tool, signing enterprise clients including Google, Crowdstrike, and BAE Systems. Product was disrupted by Claude MCPs and native AI tooling; made the deliberate decision to shut down and double down on building with the same technology.",
    highlights: ["Google", "Crowdstrike", "BAE Systems"],
    link: "https://whataidea.com",
  },
  {
    title: "Account Manager",
    company: "Euromonitor International",
    period: "Feb 2020 – Sept 2024",
    location: "London, UK",
    description:
      "Managed 19 global enterprise accounts (PepsiCo, Mondelez, Kellanova) across a £6M portfolio. Achieved 115% renewal rate through strategic account planning and measurable client value delivery.",
    highlights: ["19 enterprise accounts", "£6M portfolio", "115% renewal rate"],
  },
  {
    title: "Business Development Manager, Teamsports",
    company: "Pentland Brands",
    period: "Jan 2018 – Jul 2019",
    location: "London, UK",
    description:
      "Managed a £1M EMEA P&L; negotiated distributor agreements adding £100k annual incremental revenue and drove 80% year-on-year secondary distributor sales growth.",
    highlights: ["£1M EMEA P&L", "80% YoY sales growth"],
  },
]

export const services = [
  {
    title: "RAPID MVPs",
    description: "Transform your idea into a working product in weeks, not months. Validate fast, iterate faster.",
  },
  {
    title: "AI Automations",
    description: "Intelligent chatbots, agent swarms, and workflow automation that actually deliver ROI.",
  },
  {
    title: "AI Audits",
    description: "Comprehensive assessment of your AI readiness with actionable recommendations.",
  },
  {
    title: "AI Strategy",
    description: "Predictive analytics and AI implementation roadmaps for businesses of all sizes.",
  },
  {
    title: "RFP Generation",
    description: "AI-powered proposal generation that wins contracts and closes deals faster.",
  },
  {
    title: "Workshops",
    description: "Interactive sessions including 'When not to use AI' across HR, Manufacturing, and Publishing.",
  },
]

// The three signature engagements that make up the menu card.
// Ordered like a meal: the 2024 forum to start, the 2025 keynote as the main, the 2025 hackathon to finish.
// Dates and locations come from the real speaking history in speaking-events.ts.
export const speakingEngagements = [
  {
    event: "RAION SAIF, Gibraltar",
    date: "24–26 Mar 2024",
    venue: "Gibraltar",
    audience: "25 hand-picked global leaders",
    topic: "AI Product Development & Vibe Coding",
    type: "Invited Leader",
    course: "To start",
  },
  {
    event: "Next.js London Watch Party",
    date: "22 Oct 2025",
    venue: "London, UK",
    audience: "Developer Community",
    topic: "WordPress to Next.js Migrations & AI-Powered Development",
    type: "Keynote Speaker",
    course: "Main",
  },
  {
    event: "Cloudflare Hackathon",
    date: "2025",
    venue: "Virtual",
    audience: "Global Developer Community",
    topic: "MCP for AI Psychosis (3rd Place)",
    type: "Hackathon · 3rd Place",
    course: "To finish",
  },
]

export const achievements = {
  awards: [
    { title: "3rd Place", subtitle: "Cloudflare Hackathon", description: "MCP for AI Psychosis project" },
    { title: "4th Place", subtitle: "Anthropic & Lovable", description: "AI Agents for Trade Industry" },
    { title: "RAION SAIF", subtitle: "Gibraltar Invitation", description: "Leading 25 elite global talent" },
  ],
  results: [
    { title: "40%", subtitle: "Efficiency Boost", description: "Fintech AI agent swarms" },
    { title: "30%", subtitle: "Cost Reduction", description: "Healthcare chatbots" },
    { title: "25%", subtitle: "Avg Revenue Growth", description: "For 50+ entrepreneurs" },
  ],
}

export const stats = [
  { value: "9+", label: "Years Experience" },
  { value: "£1.5M", label: "Pipeline Built" },
  { value: "£100k+", label: "Revenue (12 months)" },
  { value: "200+", label: "Community Members" },
]

export const languages = [
  { lang: "English", level: "Native" },
  { lang: "Spanish", level: "Professional" },
  { lang: "Italian", level: "Professional" },
  { lang: "Portuguese", level: "Working" },
]

// Noah's picks, given by Noah. All London.
export const spots = [
  { dish: "Pizza", places: ["Crust Bros", "Santa Maria"] },
  { dish: "Mutton curry", places: ["Roti King"] },
  { dish: "Grilled Syrian meats", places: ["Ayan Zaman"] },
]

// Seating plan: every relationship comes from the site's existing copy.
// Logos live in /public/logos. Wordmarks replace the name; symbol marks sit beside it.
// Guests without a logo file show their name only.
type Logo = { src: string; w: number; h: number }
export type Guest = { name: string; relation: string; logos?: Logo[]; wordmark?: boolean }

export const guests: Guest[] = [
  { name: "Vercel", relation: "Keynote, Next.js London Watch Party", logos: [{ src: "/logos/vercel.svg", w: 16, h: 16 }] },
  { name: "Cloudflare", relation: "Hackathon, 3rd place", logos: [{ src: "/logos/cloudflare.svg", w: 22, h: 22 }] },
  {
    name: "Anthropic & Lovable",
    relation: "Hackathon, 4th place",
    wordmark: true,
    logos: [
      { src: "/logos/anthropic.svg", w: 18, h: 18 },
      { src: "/logos/lovable.png", w: 88, h: 15 },
    ],
  },
  { name: "RAION SAIF", relation: "Invited to Gibraltar, leading 25 elite global talent" },
  { name: "GroundCtrl", relation: "Head of Growth, Jul 2025 – Present" },
  { name: "Eli Lilly", relation: "Consulting client, Born & Brand", wordmark: true, logos: [{ src: "/logos/eli-lilly.svg", w: 57, h: 31 }] },
  { name: "Google", relation: "Enterprise client, Whataidea", wordmark: true, logos: [{ src: "/logos/google.svg", w: 18, h: 18 }] },
  { name: "Crowdstrike", relation: "Enterprise client, Whataidea", wordmark: true, logos: [{ src: "/logos/crowdstrike.svg", w: 103, h: 19 }] },
  { name: "BAE Systems", relation: "Enterprise client, Whataidea", wordmark: true, logos: [{ src: "/logos/bae-systems-mono.svg", w: 110, h: 17 }] },
  { name: "PepsiCo", relation: "Enterprise account, Euromonitor", wordmark: true, logos: [{ src: "/logos/pepsico.svg", w: 91, h: 21 }] },
  { name: "Mondelez", relation: "Enterprise account, Euromonitor", wordmark: true, logos: [{ src: "/logos/mondelez.svg", w: 88, h: 21 }] },
  { name: "Kellanova", relation: "Enterprise account, Euromonitor", wordmark: true, logos: [{ src: "/logos/kellanova.svg", w: 83, h: 21 }] },
]

export const EMAIL_SPEAKING = "noah.santoni@gmail.com"
export const EMAIL_GENERAL = "noah@bornandbrand.com"
export const LINKEDIN = "https://www.linkedin.com/in/noahsantoni/"
export const BORN_AND_BRAND = "https://bornandbrand.com"

// One primary label for the booking intent, used on every button and link.
export const BOOK_LABEL = "Book Noah to speak"
export const SPEAKING_SHEET_HREF = "/speaking"

// Real event photography with real captions and unique alt text.
// The Vercel v0 image is a post screenshot, so it lives on /speaking, not in the photo strip.
export const photos = [
  {
    src: "/events/nextjsconference.jpeg",
    event: "Next.js London Watch Party",
    meta: "London · 22 Oct 2025",
    role: "Keynote",
    alt: "Noah Santoni at the podium at the Next.js London Watch Party, with a screen reading Hi, I'm Noah, Head of Growth at GroundCtrl",
  },
  {
    src: "/events/lightningaielevenlabsclone.jpeg",
    event: "Lightning AI",
    meta: "London · 2025",
    role: "Talk",
    alt: "Noah Santoni speaking into a microphone at a Lightning AI community event in London, with Replit, Windsurf and Cursor on the screen behind him",
  },
  {
    src: "/events/DrupalAIConference.jpeg",
    event: "Drupal Meetup London",
    meta: "London · 20 Feb 2024",
    role: "Talk",
    alt: "Group photo of the Drupal Meetup London community with Noah Santoni standing in the centre",
  },
  {
    src: "/events/SurreyDevs.jpeg",
    event: "SurreyDevs",
    meta: "Surrey · 25 Jan 2024",
    role: "Talk",
    alt: "Noah Santoni with two SurreyDevs organisers in front of a screen reading Build your own chatbot with Flowise",
  },
]

// The hero print. Noah on the mic, clearly speaking, in the real Lightning AI talk.
export const heroPhoto = {
  src: "/events/lightningaielevenlabsclone.jpeg",
  alt: "Noah Santoni speaking into a microphone at a Lightning AI community event in London, in front of a screen showing Replit, Windsurf and Cursor",
  caption: "Lightning AI · London",
  captionRight: "On the mic, 2025",
}
