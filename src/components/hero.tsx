import { useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Curve } from "@/components/curve"
import { useDonate } from "@/components/donate"
import { AmountPicker } from "@/components/kit/amount-picker"
import { Button } from "@/components/ui/button"
import { fill } from "@/data/copy"
import { byNeed, img, openProjects } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

/* Giving is the first thing anyone can do here, without scrolling or opening anything. */
function Give() {
  const { t, lang, num, aed } = useI18n()
  const donate = useDonate()
  const [id, setId] = useState(openProjects[0].id)
  const [amount, setAmount] = useState(500)
  const project = openProjects.find((p) => p.id === id)!
  const gap = project.target - project.raised
  const give = Math.min(amount, gap)
  return (
    <form
      aria-label={t.give.title}
      onSubmit={(e) => { e.preventDefault(); donate(id, give) }}
      className="grid items-end gap-x-6 gap-y-4 rounded-[2rem] bg-card p-5 shadow-[0_24px_60px_-24px_oklch(0.2_0.05_160/0.45)] md:p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_auto]"
    >
      <div className="min-w-0">
        <label htmlFor="give-project" className="text-sm text-muted-foreground">{t.give.project}</label>
        <select id="give-project" value={id} onChange={(e) => setId(e.target.value)} className="-ms-1 mt-0.5 block h-9 w-full cursor-pointer truncate rounded-md bg-card text-lg font-bold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          {byNeed.filter((p) => p.raised < p.target).map((p) => <option key={p.id} value={p.id}>{p.title[lang]}</option>)}
        </select>
        <p aria-live="polite" className="mt-0.5 text-[15px] font-medium text-brand tabular-nums">{fill(t.give.gap, { amount: aed(gap) })}</p>
      </div>
      <div className="lg:[&>div]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <AmountPicker id="give-amount" presets={[100, 500, 1000, 5000]} value={give} onChange={setAmount} max={gap} inputLabel={t.bridge.custom} format={num} />
      </div>
      <Button type="submit" size="lg" disabled={!give} className="group h-12 px-7 text-base active:scale-[0.97] lg:h-11">
        {t.donate}
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
      </Button>
    </form>
  )
}

export function Hero() {
  const { t, lang } = useI18n()
  const still = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["0%", "14%"])

  return (
    <section ref={ref} id="top" className="relative">
      <div className="relative h-[67svh] min-h-[30rem] overflow-hidden bg-forest lg:h-[calc(100svh-4.5rem)] lg:min-h-[38rem]">
        <motion.div className="absolute inset-0 rtl:-scale-x-100" style={{ y }}>
          <picture>
            <source media="(max-width: 639px)" srcSet={img("hero-hp")} />
            <motion.img
              src={img("hero")}
              alt=""
              fetchPriority="high"
              className="size-full object-cover object-bottom lg:object-[60%_100%]"
              initial={{ scale: still ? 1 : 1.14 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3.2, ease }}
              style={{ transformOrigin: "68% 75%" }}
            />
          </picture>
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/25 to-black/10 lg:bg-linear-to-r lg:from-black/75 lg:via-black/30 lg:to-black/5 lg:rtl:bg-linear-to-l" />
        <div className="absolute inset-x-0 top-0 hidden h-32 bg-linear-to-b from-black/45 to-transparent lg:block" />
        <div className="shell relative flex h-full flex-col pt-28 text-white lg:justify-center lg:pt-0 lg:pb-16">
          <h1 key={lang} className="text-[clamp(2rem,1.02rem+5vw,5.75rem)] leading-[1.04] font-extrabold tracking-[-0.04em] lg:max-w-[11em]">
            {t.hero.title.split(" ").map((w, i) => (
              <span key={i}>
                <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                  <motion.span className="inline-block" initial={{ y: still ? 0 : "115%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.25 + i * 0.07 }}>{w}</motion.span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <motion.p className="mt-4 max-w-md text-lg leading-relaxed md:mt-6 md:text-xl" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.75 }}>{t.hero.sub}</motion.p>
        </div>
        <Curve edge="bottom" className="text-background" />
      </div>
      <motion.div className="shell relative -mt-16 lg:-mt-24" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.85 }}>
        <Give />
      </motion.div>
    </section>
  )
}
