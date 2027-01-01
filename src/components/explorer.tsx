import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { cn } from "cn"
import { Curve } from "@/components/curve"
import { useDonate } from "@/components/donate"
import { DotMap } from "@/components/kit/dot-map"
import { CountUp } from "@/components/kit/impact-stat"
import { FundingLine } from "@/components/kit/project-card"
import { statusColor } from "@/components/kit/status-badge"
import { StatusBadge } from "@/components/status"
import { Button } from "@/components/ui/button"
import { fill } from "@/data/copy"
import { img, projects, totals, type Status } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease, Reveal } from "@/lib/motion"

const filters = ["all", "running", "planned", "done"] as const
const westToEast = [...projects].sort((a, b) => a.lng - b.lng)

export function Explorer() {
  const { t, lang, num, aed } = useI18n()
  const donate = useDonate()
  const still = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.3 })
  const [filter, setFilter] = useState<"all" | Status>("all")
  const [id, setId] = useState(westToEast[0].id)
  const [touched, setTouched] = useState(false)

  const visible = useMemo(() => westToEast.filter((p) => filter === "all" || p.status === filter), [filter])
  const shown = useMemo(() => new Set(visible.map((p) => p.id)), [visible])
  const project = projects.find((p) => p.id === id)!
  const pins = useMemo(() => projects.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, label: `${p.title[lang]}, ${p.loc[lang]}`, color: statusColor[p.status] })), [lang])

  const pick = (next: string) => {
    setTouched(true)
    setId(next)
  }
  const step = (d: number) => {
    const i = visible.findIndex((p) => p.id === id)
    pick(visible[(i + d + visible.length) % visible.length].id)
  }

  /* Travels west to east by itself until someone takes over. */
  useEffect(() => {
    if (touched || still || !inView) return
    const timer = setInterval(() => setId((cur) => westToEast[(westToEast.findIndex((p) => p.id === cur) + 1) % westToEast.length].id), 4200)
    return () => clearInterval(timer)
  }, [touched, still, inView])

  const stats = [[totals.projects, t.stats.projects], [totals.done, t.stats.done], [totals.provinces, t.stats.provinces]] as const

  return (
    <section id="peta" className="forest relative overflow-hidden pt-32 pb-36 md:pt-48 md:pb-56">
      <div className="absolute inset-x-0 top-0 h-0 text-[var(--page)]"><Curve edge="top" /></div>
      <Curve edge="bottom" className="text-[var(--page)]" />
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <Reveal>
            <h2 className="section-title">{t.map.title}</h2>
            <p className="mt-5 text-lg md:text-xl"><strong className="font-bold"><CountUp value={totals.raised} prefix="AED " format={num} /></strong> {t.stats.raised}</p>
          </Reveal>
          <dl className="flex gap-8 md:gap-12">
            {stats.map(([value, label], i) => (
              <Reveal key={label} delay={0.08 * (i + 1)} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[15px] text-muted-foreground">{label}</dt>
                <dd className="text-5xl leading-none font-extrabold tracking-[-0.045em] md:text-6xl"><CountUp value={value} format={num} /></dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div ref={root} onPointerDown={() => setTouched(true)} className="mt-12 md:mt-16">
          <div role="group" aria-label={t.map.label}><DotMap pins={pins} selected={id} shown={shown} onSelect={pick} /></div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => {
                    setTouched(true)
                    setFilter(f)
                    const next = westToEast.filter((p) => f === "all" || p.status === f)
                    if (!next.some((p) => p.id === id)) setId(next[0].id)
                  }}
                  className={cn("relative flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] font-semibold outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring", filter === f ? "text-forest" : "text-foreground hover:bg-card")}
                >
                  {filter === f && <motion.span layoutId="map-filter" className="absolute inset-0 rounded-full bg-white" transition={{ duration: 0.45, ease }} />}
                  {f !== "all" && filter !== f && <span className="relative size-2 rounded-full" style={{ background: statusColor[f] }} />}
                  <span className="relative">{t.status[f]}</span>
                </button>
              ))}
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <Button variant="secondary" size="icon-lg" aria-label={t.map.prev} onClick={() => step(-1)} className="bg-card text-foreground hover:bg-accent"><ChevronLeft className="rtl:rotate-180" /></Button>
              <Button variant="secondary" size="icon-lg" aria-label={t.map.next} onClick={() => step(1)} className="bg-card text-foreground hover:bg-accent"><ChevronRight className="rtl:rotate-180" /></Button>
            </div>
          </div>

          <div className="mt-6 min-h-[34rem] sm:min-h-[19rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={id} className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease }}>
                <div className="h-56 overflow-hidden rounded-[2rem] bg-card sm:h-76">
                  <motion.img src={img(project.img)} alt="" className="size-full object-cover" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease }} />
                </div>
                <div className="flex min-w-0 flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-[15px] text-muted-foreground"><StatusBadge status={project.status} />{project.loc[lang]}</div>
                  <h3 className="mt-3 text-2xl leading-tight font-bold tracking-tight md:text-3xl">{project.title[lang]}</h3>
                  <p className="mt-2 mb-6 line-clamp-3 max-w-xl text-base leading-relaxed">{project.desc[lang]}</p>
                  <div className="mt-auto flex flex-wrap items-end gap-x-8 gap-y-4">
                    <div className="min-w-56 flex-1"><FundingLine raised={project.raised} target={project.target} status={project.status} fundedLabel={t.projects.funded} gapLabel={fill(t.give.gap, { amount: aed(project.target - project.raised) })} progressLabel={t.dialog.progress} format={num} /></div>
                    {project.raised < project.target && <Button size="lg" onClick={() => donate(project.id)} className="h-11 active:scale-[0.97]">{t.map.fund}</Button>}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
