"use client"

import { useEffect } from "react"
import { animate, onScroll } from "animejs"

export default function ScrollProgress() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const a = animate(".progress-fill", {
      id: "Page progress",
      scaleX: { from: 0, to: 1 },
      ease: "linear",
      autoplay: onScroll({
        id: "Page progress observer",
        target: "main",
        enter: "start start",
        leave: "end end",
        sync: 0.4,
      }),
    })
    return () => {
      a.revert()
    }
  }, [])
  return (
    <div className="fixed left-0 right-0 top-0 z-[55] h-[3px] bg-transparent pointer-events-none">
      <div className="progress-fill h-full origin-left bg-flame" style={{ transform: "scaleX(0)" }} />
    </div>
  )
}
