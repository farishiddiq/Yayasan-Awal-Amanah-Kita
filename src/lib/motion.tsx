import { useEffect, useState, type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

export const ease = [0.16, 1, 0.3, 1] as const

/* Rises into place once, the first time it is seen. */
export function Reveal({ children, delay = 0, y = 24, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const still = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: still ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={still ? { duration: 0.15 } : { duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function useMedia(query: string) {
  const [hit, setHit] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const m = matchMedia(query)
    const on = () => setHit(m.matches)
    on()
    m.addEventListener("change", on)
    return () => m.removeEventListener("change", on)
  }, [query])
  return hit
}
