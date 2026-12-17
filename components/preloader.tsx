"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const timer = setTimeout(() => {
      setIsVisible(false)
      document.body.style.overflow = "unset"
    }, 2200)
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#0e0e10] text-[#f1ece2]"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "28%" }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-[#ff4b1f]"
          />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative font-[family-name:var(--font-instrument)] text-[16vw] italic leading-[0.9] tracking-tight mix-blend-difference text-white"
          >
            Noah Santoni
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
