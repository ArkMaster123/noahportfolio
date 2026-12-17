"use client"

import type React from "react"

import { useEffect } from "react"
import Lenis from "lenis"
import { engine } from "animejs"

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    })

    // One clock for scroll and animation: Lenis and Anime.js advance in the same frame,
    // so scroll-linked motion never lags the smoothed scroll position.
    engine.useDefaultMainLoop = false
    let frame = 0
    const tick = (time: number) => {
      lenis.raf(time)
      engine.update(time)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      engine.useDefaultMainLoop = true
      engine.wake()
    }
  }, [])

  return <>{children}</>
}
