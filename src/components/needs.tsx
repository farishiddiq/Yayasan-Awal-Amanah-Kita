import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "cn"
import { StatusBadge } from "@/components/status"
import { img, projects } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { Reveal } from "@/lib/motion"

/* One real project stands for each need. */
const panels = [
  { id: "KJ-2025-0012", photo: "infrastruktur", focus: "38% 50%" },
  { id: "KJ-2025-0030", photo: "sumur-sumba", focus: "72% 50%" },
  { id: "KJ-2025-0013", photo: "suka-maju", focus: "62% 50%" },
  { id: "KJ-2025-0018", photo: "klinik-deli", focus: "45% 50%" },
]

export function Needs() {
  const { t } = useI18n()
  const [open, setOpen] = useState(0)
  return (
    <section className="shell pt-28 pb-28 md:pt-40 md:pb-40">
      <Reveal><h2 className="section-title max-w-[17em]">{t.needs.title}</h2></Reveal>
      <div className="mt-10 flex flex-col gap-3 md:mt-16 lg:h-[36rem] lg:flex-row">
        {t.needs.items.map((item, i) => {
          const on = open === i
          const project = projects.find((p) => p.id === panels[i].id)!
          return (
            <Reveal key={item.title} delay={i * 0.08} className={cn("min-w-0 transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-full lg:basis-0", on ? "h-[26rem] lg:grow-[3.6]" : "h-24 lg:grow")}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                onFocus={() => setOpen(i)}
                className="group relative block size-full overflow-hidden rounded-[2rem] bg-forest text-start text-white outline-none focus-visible:ring-4 focus-visible:ring-ring"
              >
                <img src={img(panels[i].photo)} alt="" loading="lazy" className={cn("absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out", on ? "scale-100" : "scale-110")} style={{ objectPosition: panels[i].focus }} />
                <span className={cn("absolute inset-0 transition-colors duration-500", on ? "bg-black/10" : "bg-black/45")} />
                <span className={cn("absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/80 to-transparent transition-opacity duration-500", on ? "opacity-100" : "opacity-60")} />
                <span className="absolute inset-x-0 bottom-0 block p-6 lg:p-7">
                  <span className="flex items-center justify-between gap-3">
                    <span className={cn("block text-2xl leading-tight font-bold tracking-tight", on && "lg:text-4xl")}>{item.title}</span>
                    <Plus aria-hidden className={cn("size-6 shrink-0 transition-[rotate,opacity] duration-500 lg:hidden", on && "rotate-45 opacity-0")} />
                  </span>
                  <span className={cn("grid transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100 delay-150" : "grid-rows-[0fr] opacity-0")}>
                    <span className="block overflow-hidden">
                      <span className="block w-[min(28rem,72vw)] pt-3 text-lg leading-snug">{item.body}</span>
                      <span className="mt-4 block"><StatusBadge status={project.status} /></span>
                    </span>
                  </span>
                </span>
              </button>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
