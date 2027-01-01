import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { useI18n } from "@/lib/i18n"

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
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ value, prefix = "" }: { value: number; prefix?: string }) {
  const { num } = useI18n()
  const still = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen) return
    if (still) return setN(value)
    const run = animate(0, value, { duration: 1.6, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, still, value])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{prefix}{num(n)}</span>
      <span className="sr-only">{prefix}{num(value)}</span>
    </span>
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
