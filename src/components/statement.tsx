import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { CountUp } from "@/components/kit/impact-stat"
import { totals } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { Reveal } from "@/lib/motion"

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.16, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export function Statement() {
  const { t, num } = useI18n()
  const still = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] })
  const words = t.statement.split(" ")
  const stats = [
    [totals.projects, t.stats.projects],
    [totals.done, t.stats.done],
    [totals.provinces, t.stats.provinces],
    [totals.raised, t.stats.raised],
  ] as const

  return (
    <section className="shell py-28 md:py-40">
      <p ref={ref} className="max-w-5xl text-[clamp(1.5rem,1rem+2vw,2.5rem)] leading-[1.25] font-medium tracking-[-0.025em]">
        {still ? t.statement : words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>)}
      </p>
      <dl className="mt-16 grid grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10 md:mt-24 lg:grid-cols-[1fr_1fr_1fr_2fr]">
        {stats.map(([value, label], i) => (
          <Reveal key={label} delay={i * 0.08} className={`flex flex-col-reverse justify-end ${i === 3 ? "col-span-3 lg:col-span-1" : ""}`}>
            <dt className="mt-2 text-base text-muted-foreground">{label}</dt>
            <dd className="text-[clamp(2.75rem,1.6rem+3.4vw,4.5rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap">
              <CountUp value={value} format={num} prefix={i === 3 ? "AED " : ""} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
