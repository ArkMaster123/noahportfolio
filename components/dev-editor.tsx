"use client"

// Loads the Anime.js editor in development only. It must be imported before any
// component that creates animations. The NODE_ENV check lets the bundler drop it in production.
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@animatorkit/editor")
}

export default function DevEditor() {
  return null
}
