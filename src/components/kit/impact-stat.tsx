import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

interface CountUpProps {
  value: number
  prefix?: string
  format?: (n: number) => string
}

const plain = (n: number) => n.toLocaleString("id-ID")

/* Counts once when first seen. Screen readers get the final number straight away. */
export function CountUp({ value, prefix = "", format = plain }: CountUpProps) {
  const still = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const from = useRef(0)
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen) return
    if (still) {
      from.current = value
      setN(value)
      return
    }
    const run = animate(from.current, value, {
      duration: from.current ? 0.6 : 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        from.current = v
        setN(Math.round(v))
      },
    })
    return () => run.stop()
  }, [seen, still, value])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{prefix}{format(n)}</span>
      <span className="sr-only">{prefix}{format(value)}</span>
    </span>
  )
}

/* `source` is required on purpose: a number nobody can trace does not belong on the page. */
export function ImpactStat({ label, source, ...count }: CountUpProps & { label: string; source: string }) {
  return (
    <div>
      <p className="text-4xl leading-none font-semibold tracking-[-0.045em] whitespace-nowrap md:text-5xl"><CountUp {...count} /></p>
      <p className="mt-2.5 text-base font-medium">{label}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{source}</p>
    </div>
  )
}
