import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { MapPin } from "lucide-react"
import { cn } from "cn"
import { useDonate } from "@/components/donate"
import { FundingLine, ProjectCard } from "@/components/kit/project-card"
import { StatusBadge } from "@/components/status"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { fill } from "@/data/copy"
import { img, projects, type Program, type Project } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease, Reveal } from "@/lib/motion"

const tabs: ("all" | Program)[] = ["all", "infrastructure", "welfare", "green"]

export function Projects() {
  const { t, lang, num } = useI18n()
  const donate = useDonate()
  const [tab, setTab] = useState<(typeof tabs)[number]>("all")
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState<Project | null>(null)
  const [last, setLast] = useState<Project>(projects[0])

  const list = projects.filter((p) => tab === "all" || p.program === tab)
  const shown = all ? list : list.slice(0, 6)
  const money = (p: Project) => ({ raised: p.raised, target: p.target, status: p.status, fundedLabel: t.projects.funded, progressLabel: t.dialog.progress, format: num })
  const name = (k: (typeof tabs)[number]) => (k === "all" ? t.projects.all : t.programs[k].title)

  return (
    <section id="proyek" className="border-y bg-muted">
      <div className="shell py-28 md:py-36">
        <Reveal><h2 className="section-title max-w-3xl">{t.projects.title}</h2></Reveal>
        <Reveal delay={0.08}><p className="mt-4 max-w-xl text-lg text-muted-foreground">{t.projects.sub}</p></Reveal>

        <Reveal delay={0.14} className="-mx-5 mt-8 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
          <div role="group" aria-label={t.nav.programs} className="flex w-max rounded-lg border bg-background p-1">
            {tabs.map((k) => (
              <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={cn("relative h-9 rounded-md px-3.5 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", tab === k ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                {tab === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-md bg-primary" transition={{ duration: 0.45, ease }} />}
                <span className="relative">{name(k)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.55, ease, delay: (i % 3) * 0.06 }}
              >
                <ProjectCard title={p.title[lang]} place={p.loc[lang]} image={img(p.img)} statusLabel={t.status[p.status]} onOpen={() => { setLast(p); setOpen(p) }} {...money(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {list.length > 6 && (
          <div className="mt-8 flex justify-center">
            <Button variant="outline" size="lg" className="h-11 active:scale-[0.97]" aria-expanded={all} onClick={() => setAll(!all)}>
              {all ? t.projects.less : fill(t.projects.more, { n: num(list.length) })}
            </Button>
          </div>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92svh] gap-0 overflow-y-auto rounded-2xl p-1 sm:max-w-xl" closeLabel={t.dialog.close} closeClassName="top-4 end-4 grid size-8 place-items-center rounded-full border bg-background opacity-100">
          <img src={img(last.img)} alt="" className="aspect-16/9 w-full rounded-xl object-cover" />
          <div className="grid gap-4 p-4 md:p-5">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <StatusBadge status={last.status} />
              <span className="flex items-center gap-1"><MapPin className="size-3.5" />{last.loc[lang]}</span>
              <span>{last.id}</span>
            </div>
            <DialogTitle className="text-2xl leading-tight tracking-tight">{last.title[lang]}</DialogTitle>
            <DialogDescription className="text-base text-foreground">{last.desc[lang]}</DialogDescription>
            <FundingLine {...money(last)} />
            {last.raised < last.target && (
              <Button size="lg" className="mt-1 h-11" onClick={() => { setOpen(null); donate(last.id) }}>{t.map.fund}</Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
