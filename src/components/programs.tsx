import { useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { cn } from "cn"
import { byProgram, img, type Program } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { Reveal } from "@/lib/motion"

function Tile({ program, photo, className, children }: { program: Program; photo: string; className?: string; children?: ReactNode }) {
  const { t, num, aed } = useI18n()
  const still = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-7%", "7%"])
  const text = t.programs[program]
  const sum = byProgram(program)
  return (
    <div className={cn("group flex h-full flex-col rounded-2xl border bg-muted p-1", className)}>
      <div ref={ref} className="relative min-h-56 flex-1 overflow-hidden rounded-xl border">
        <motion.div className="absolute -inset-y-[8%] inset-x-0" style={{ y }}>
          <img src={img(photo)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
        </motion.div>
      </div>
      <div className="p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{text.title}</h3>
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{num(sum.count)} {t.programs.unit}</span>
        </div>
        <p className="mt-1.5 max-w-md text-base leading-snug">{text.body}</p>
        {children}
        <p className="mt-4 text-sm text-muted-foreground">{t.map.raised} <span className="font-medium text-foreground tabular-nums">{aed(sum.raised)}</span></p>
      </div>
    </div>
  )
}

export function Programs() {
  const { t } = useI18n()
  const tags = t.programs.infrastructure.tags
  return (
    <section id="program" className="shell py-28 md:py-36">
      <Reveal><h2 className="section-title max-w-3xl">{t.programs.title}</h2></Reveal>
      <Reveal delay={0.08}><p className="mt-4 max-w-xl text-lg text-muted-foreground">{t.programs.sub}</p></Reveal>
      <div className="mt-10 grid gap-4 md:mt-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-rows-2">
        <Reveal className="lg:row-span-2">
          <Tile program="infrastructure" photo="infrastruktur">
            <div dir="ltr" className="-mx-1 mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <div className="flex w-max animate-[marquee_26s_linear_infinite] hover:[animation-play-state:paused]">
                {[0, 1, 2, 3].map((k) => (
                  <ul key={k} aria-hidden={k > 0} className="flex">
                    {tags.map((tag) => <li key={tag} className="me-2 rounded-full border bg-background px-3 py-1 text-sm font-medium whitespace-nowrap">{tag}</li>)}
                  </ul>
                ))}
              </div>
            </div>
          </Tile>
        </Reveal>
        <Reveal delay={0.08}><Tile program="welfare" photo="kesejahteraan" /></Reveal>
        <Reveal delay={0.16}><Tile program="green" photo="tanam-bakau" /></Reveal>
      </div>
    </section>
  )
}
