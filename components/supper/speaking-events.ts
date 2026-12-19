// Real speaking history, kept verbatim from the copy already on the site
// (the old speaking page and the homepage data). No invented dates, audiences or quotes.

export type SpeakingType = "keynote" | "featured" | "invited" | "hackathon" | "community"

export interface SpeakingEvent {
  id: string
  title: string
  date: string
  year: string
  location: string
  audience: string
  description: string
  type: SpeakingType
  photo?: string
  photoAlt?: string
  link?: string
  linkLabel?: string
  tags: string[]
  featured?: boolean
}

export const eventTypeLabels: Record<SpeakingType, string> = {
  keynote: "Keynote",
  featured: "Featured Speaker",
  invited: "Invited Leader",
  hackathon: "Hackathon · 3rd Place",
  community: "Community",
}

export const speakingHistory: SpeakingEvent[] = [
  {
    id: "nextjs-london",
    title: "Next.js London Watch Party",
    date: "October 22, 2025",
    year: "2025",
    location: "London, UK",
    audience: "Developer Community",
    description:
      "Speaking at the Next.js London Watch Party as Head of Growth at GroundCtrl, covering MVPs, AI-powered app migrations, and how we help businesses escape legacy tech debt. Presented to a live London audience alongside the global Next.js conference stream.",
    type: "keynote",
    photo: "/events/nextjsconference.jpeg",
    photoAlt:
      "Noah Santoni at the podium at the Next.js London Watch Party in front of a screen reading Hi, I'm Noah, Head of Growth at GroundCtrl",
    tags: ["Next.js", "AI", "GroundCtrl", "London"],
    featured: true,
  },
  {
    id: "cloudflare",
    title: "Cloudflare Hackathon",
    date: "2025",
    year: "2025",
    location: "Virtual",
    audience: "Global Developer Community",
    description: "MCP for AI Psychosis project. 3rd place at the Cloudflare Hackathon.",
    type: "hackathon",
    tags: ["Cloudflare", "MCP", "Hackathon"],
    featured: true,
  },
  {
    id: "vercel-v0",
    title: "How v0 Became whatAIdea's Chief Prototype Officer",
    date: "March 6, 2025",
    year: "2025",
    location: "Online (Vercel Community)",
    audience: "Global Developer Community",
    description:
      "Invited by Vercel staff to share how v0 revolutionised the prototyping process at whatAIdea, making it an integral part of the development workflow. Hosted on Vercel's official community platform alongside Vercel's Amy Egan.",
    type: "featured",
    photo: "/events/vercelv0event.png",
    photoAlt: "Post announcing the v0 community session with whatAIdea, titled Chief Prototype Officer for whatAIdea",
    link: "https://vercel.com",
    linkLabel: "vercel.com",
    tags: ["Vercel", "v0", "Prototyping", "AI"],
    featured: true,
  },
  {
    id: "gibraltar-saif",
    title: "RAION Sovereign AI Forum (SAIF)",
    date: "March 24–26, 2024",
    year: "2024",
    location: "Gibraltar",
    audience: "25 hand-picked global leaders",
    description:
      "Invited to join an exclusive group of 25 leaders and experts in emerging tech and defence from the US, UK, Europe, Asia and Space. The RAION SAIF unites global AI, business and government leaders to advance society through the 4th industrial revolution. Sponsored by raion.io.",
    type: "invited",
    tags: ["Defence", "Sovereign AI", "Gibraltar", "Government"],
    featured: true,
  },
  {
    id: "lightning-ai",
    title: "Lightning AI: Replit, Windsurf, Cursor",
    date: "2025",
    year: "2025",
    location: "London, UK",
    audience: "AI Developer Community",
    description:
      "Speaking at a Lightning AI community event showcasing the vibe-coding toolchain, covering Replit, Windsurf, and Cursor and how to build production-grade products with AI-first development workflows.",
    type: "community",
    photo: "/events/lightningaielevenlabsclone.jpeg",
    photoAlt:
      "Noah Santoni speaking into a microphone at a Lightning AI community event in London, with Replit, Windsurf and Cursor on the screen behind him",
    tags: ["Vibe Coding", "Cursor", "Replit", "Windsurf"],
  },
  {
    id: "drupal-london",
    title: "Drupal Meetup London",
    date: "February 20, 2024",
    year: "2024",
    location: "London, UK",
    audience: "Drupal & Web Developer Community",
    description:
      "Presented on integrating Flowise with LLM models and datasets, demonstrating how to create intelligent, conversational agents that enhance user engagement and automate site interactions.",
    type: "community",
    photo: "/events/DrupalAIConference.jpeg",
    photoAlt:
      "Group photo of the Drupal Meetup London community, with Noah Santoni standing in the centre in a cream jumper",
    tags: ["Drupal", "Flowise", "LLMs", "Conversational AI"],
  },
  {
    id: "surrey-devs",
    title: "SurreyDevs: Build Your Own Chatbot",
    date: "January 25, 2024",
    year: "2024",
    location: "Surrey, UK",
    audience: "Local Developer Community",
    description:
      'Delivered a presentation on "How to build your own chatbot for less than a cup of coffee", sharing expertise in accessible, affordable AI solutions using Flowise and open-source LLMs.',
    type: "community",
    photo: "/events/SurreyDevs.jpeg",
    photoAlt:
      "Noah Santoni with two SurreyDevs organisers in front of a screen reading Build your own chatbot with Flowise",
    tags: ["Flowise", "LLMs", "Chatbots", "Open Source"],
  },
  {
    id: "futures-forum",
    title: "Futures Forum: AI/LLM Meetup Launch",
    date: "November 21, 2023",
    year: "2023",
    location: "London, UK",
    audience: "AI & Tech Community",
    description:
      "Joined the inaugural Futures Forum exploring how generative AI and LLMs are shaping the world, participating in talks and networking with industry peers at this landmark early community event.",
    type: "community",
    tags: ["Generative AI", "LLMs", "Community"],
  },
]
