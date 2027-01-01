"use client"

import { useState } from "react"

export default function CopySkill({ name, text }: { name: string; text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
    } catch {
      // Some in-app browsers block the clipboard API, so try the older way.
      const area = document.createElement("textarea")
      area.value = text
      area.readOnly = true
      area.style.cssText = "position:fixed;top:0;opacity:0"
      document.body.append(area)
      area.select()
      area.setSelectionRange(0, text.length)
      const ok = document.execCommand("copy")
      area.remove()
      setState(ok ? "copied" : "failed")
    }
  }

  return (
    <>
      <button type="button" className="copy" onClick={copy} aria-label={`Copy the skill: ${name}`}>
        {state === "copied" ? "Copied!" : "Copy skill"}
      </button>
      <span className="copy-note" role="status">
        {state === "copied" && "Now paste it into your AI."}
        {state === "failed" && "Couldn't copy. Open “Read it first” and copy it by hand."}
      </span>
    </>
  )
}
