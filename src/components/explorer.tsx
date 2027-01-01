import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { cn } from "cn"
import { useDonate } from "@/components/donate"
import { DotMap } from "@/components/kit/dot-map"
import { FundingBar } from "@/components/kit/funding-bar"
import { statusColor } from "@/components/kit/status-badge"
import { StatusBadge } from "@/components/status"
import { Button } from "@/components/ui/button"
import { img, progress, projects, thumb, type Status } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

const filters = ["all", "running", "planned", "done"] as const

export function Explorer() {
  const { t, lang, num, aed } = useI18n()
  const donate = useDonate()
  const still = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const inView = useInView(root, { amount: 0.3 })
  const [filter, setFilter] = useState<"all" | Status>("all")
  const [id, setId] = useState(projects[0].id)
  const [touched, setTouched] = useState(false)

  const visible = useMemo(() => projects.filter((p) => filter === "all" || p.status === filter), [filter])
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

  /* Tours the projects by itself until someone takes over. */
  useEffect(() => {
    if (touched || still || !inView) return
    const timer = setInterval(() => setId((cur) => projects[(projects.findIndex((p) => p.id === cur) + 1) % projects.length].id), 4200)
    return () => clearInterval(timer)
  }, [touched, still, inView])

  useEffect(() => {
    const box = list.current
    const item = box?.querySelector<HTMLElement>(`[data-id="${id}"]`)
    if (box && item) box.scrollTo({ top: item.offsetTop - box.clientHeight / 2 + item.clientHeight / 2, behavior: still ? "auto" : "smooth" })
  }, [id, still])

  return (
    <div ref={root} onPointerDown={() => setTouched(true)} className="rounded-2xl border bg-muted p-1">
      <div className="flex items-center gap-1 overflow-x-auto p-1.5 [scrollbar-width:none]">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => {
              setTouched(true)
              setFilter(f)
              const next = projects.filter((p) => f === "all" || p.status === f)
              if (!next.some((p) => p.id === id)) setId(next[0].id)
            }}
            className={cn("relative flex h-8 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", filter === f ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {filter === f && <motion.span layoutId="map-filter" className="absolute inset-0 rounded-md border bg-background" transition={{ duration: 0.45, ease }} />}
            {f !== "all" && <span className="relative size-1.5 rounded-full" style={{ background: statusColor[f] }} />}
            <span className="relative">{t.status[f]}</span>
            <span className="relative tabular-nums opacity-70">{num(f === "all" ? projects.length : projects.filter((p) => p.status === f).length)}</span>
          </button>
        ))}
        <div className="ms-auto flex shrink-0 gap-1 lg:hidden">
          <Button variant="outline" size="icon-sm" aria-label={t.map.prev} onClick={() => step(-1)}><ChevronLeft className="rtl:rotate-180" /></Button>
          <Button variant="outline" size="icon-sm" aria-label={t.map.next} onClick={() => step(1)}><ChevronRight className="rtl:rotate-180" /></Button>
        </div>
      </div>

      <div className="grid overflow-hidden rounded-xl border bg-background lg:h-[38rem] lg:grid-cols-[18rem_minmax(0,1fr)]">
        <ul ref={list} aria-label={t.nav.projects} className="relative hidden overflow-y-auto overscroll-contain border-e p-2 [scrollbar-width:thin] lg:block">
          {visible.map((p) => (
            <li key={p.id} data-id={p.id}>
              <button
                type="button"
                aria-pressed={p.id === id}
                onClick={() => pick(p.id)}
                className="relative flex w-full items-center gap-3 rounded-lg p-2 text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {p.id === id && <motion.span layoutId="map-row" className="absolute inset-0 rounded-lg bg-muted" transition={{ duration: 0.5, ease }} />}
                <img src={thumb(p.img)} alt="" loading="lazy" className="relative size-10 shrink-0 rounded-md object-cover" />
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{p.title[lang]}</span>
                  <span className="block truncate text-[13px] text-muted-foreground">{p.loc[lang]}</span>
                </span>
                <span className="relative text-[13px] tabular-nums" style={{ color: statusColor[p.status] }}>{num(progress(p))}%</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex min-w-0 flex-col">
          <div role="group" aria-label={t.map.label} className="relative flex flex-1 items-center py-4 lg:px-5">
            <DotMap pins={pins} selected={id} shown={shown} onSelect={pick} />
          </div>
          <div className="relative overflow-hidden border-t">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={project.id}
                className="grid gap-4 p-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-5"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="h-40 overflow-hidden rounded-lg bg-muted sm:h-full sm:min-h-40">
                  <motion.img src={img(project.img)} alt="" className="size-full object-cover sm:absolute sm:h-40 sm:w-52 sm:rounded-lg" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }} />
                </div>
                <div className="flex min-w-0 flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="text-lg font-semibold tracking-tight">{project.title[lang]}</h3>
                    <StatusBadge status={project.status} />
                    <span className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5" />{project.loc[lang]}</span>
                  </div>
                  <p className="line-clamp-2 min-h-[2lh] max-w-2xl text-[15px] leading-snug">{project.desc[lang]}</p>
                  <div className="mt-auto flex flex-wrap items-end gap-x-6 gap-y-3">
                    <div className="grid min-w-52 flex-1 gap-2 text-sm">
                      <div className="flex justify-between gap-3 tabular-nums">
                        <span><strong className="font-semibold">{aed(project.raised)}</strong> <span className="text-muted-foreground">/ {num(project.target)}</span></span>
                        <span className="font-medium">{num(progress(project))}%</span>
                      </div>
                      <FundingBar raised={project.raised} target={project.target} status={project.status} label={t.dialog.progress} />
                    </div>
                    {project.raised < project.target ? (
                      <Button onClick={() => donate(project.id)} className="active:scale-[0.97]">{t.map.fund}</Button>
                    ) : (
                      <span className="flex h-9 items-center text-sm font-medium text-done">{t.projects.funded}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
