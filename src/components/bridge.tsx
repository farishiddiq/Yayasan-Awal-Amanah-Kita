import { useMemo, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react"
import { cn } from "cn"
import { AmountInput, Presets, useDonate } from "@/components/donate"
import { Button } from "@/components/ui/button"
import { fill } from "@/data/copy"
import { projects } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease, useMedia } from "@/lib/motion"

/* The bridge is a chart: one plank is AED 5,000 of this project's real target. */
const project = projects[0]
const PLANK = 5000
const TOTAL = project.target / PLANK
const FUNDED = project.raised / PLANK
const GAP = project.target - project.raised

const W = 1400
const H = 470
const LEFT = 170
const RIGHT = W - LEFT
const STEP = (RIGHT - LEFT) / TOTAL
const T1 = 310
const T2 = W - T1
const TOP = 62
const deckY = (x: number) => 296 + 15 * (1 - ((x - W / 2) / (W / 2 - LEFT)) ** 2)
const cableY = (x: number) => {
  if (x < T1) return TOP + ((T1 - x) / (T1 - 110)) * 240
  if (x > T2) return TOP + ((x - T2) / (W - 110 - T2)) * 240
  const u = (x - W / 2) / (W / 2 - T1)
  return 252 - (252 - TOP) * u * u
}
const line = (f: (x: number) => number, from: number, to: number) => {
  let d = ""
  for (let x = from; x <= to; x += 10) d += `${d ? "L" : "M"}${x} ${f(x).toFixed(1)}`
  return d
}
const ground = (x: number) => {
  const d = Math.min(x, W - x)
  if (d < 165) return 298 + Math.sin(x / 40) * 2
  return 298 + ((d - 165) / 70) ** 1.5 * 150
}
const bank = (() => {
  const out: [number, number][] = []
  for (let x = -423; x < W + 420; x += 11) for (let y = 304; y < H; y += 11) if (y > ground(x) + 4) out.push([x, y])
  return out
})()

function Child({ i }: { i: number }) {
  return (
    <g transform={`translate(${-i * 21} 0)`}>
      <g style={{ animation: `bob 0.9s ${i * 0.17}s ease-in-out infinite` }}>
        <path d="M-3 -11V0M3 -11V0" stroke="var(--foreground)" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="-10" y="-27" width="7" height="12" rx="3" fill="var(--brand)" />
        <rect x="-5.5" y="-29" width="11" height="14" rx="3.5" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1.6" />
        <rect x="-5.5" y="-16.5" width="11" height="8" rx="2" fill="oklch(0.58 0.21 27)" />
        <circle cy="-35" r="5" fill="var(--foreground)" />
      </g>
    </g>
  )
}

function Scene({ cables, built, given, label }: { cables: number; built: number; given: number; label: string }) {
  const full = Math.floor(given)
  const part = given - full
  const walked = Math.min(TOTAL, built + full)
  const arrived = built >= FUNDED && given >= TOTAL - FUNDED
  const kidsX = arrived ? RIGHT + 92 : built < 8 ? 156 : LEFT + walked * STEP - 14

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible" role="img" aria-label={label}>
      <g fill="var(--dot)">
        {bank.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />)}
      </g>
      <g fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="14 10">
        {[418, 436, 454].map((y, i) => (
          <path key={y} opacity={0.75 - i * 0.2} d={`M${262 + i * 9} ${y}H${W - 262 - i * 9}`} style={{ animation: `flow ${2.4 + i * 0.7}s linear infinite` }} />
        ))}
      </g>

      {/* home on one bank, school on the other */}
      <g fill="var(--background)" stroke="var(--foreground)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M24 298V262H78V298Z" /><path d="M14 264L51 236L88 264Z" fill="var(--foreground)" /><path d="M44 298V278H58V298Z" fill="var(--foreground)" />
        <path d={`M${W - 96} 298V254H${W - 12}V298Z`} /><path d={`M${W - 106} 256L${W - 54} 226L${W - 2} 256Z`} fill="var(--foreground)" />
        <path d={`M${W - 62} 298V274H${W - 46}V298Z`} fill="var(--foreground)" />
        <path d={`M${W - 86} 266h14v12h-14zM${W - 36} 266h14v12h-14z`} strokeWidth="2" />
        <path d={`M${W - 54} 226V186`} />
      </g>
      <path d={`M${W - 54} 186h26v8h-26z`} fill="oklch(0.58 0.21 27)" /><path d={`M${W - 54} 194h26v8h-26z`} fill="white" stroke="var(--border)" />

      <g stroke="var(--foreground)" fill="none" strokeLinecap="round">
        {[T1, T2].map((x) => (
          <motion.path key={x} strokeWidth="7" d={`M${x - 13} 428L${x - 7} ${TOP - 6}M${x + 13} 428L${x + 7} ${TOP - 6}M${x - 9} 130H${x + 9}M${x - 10} 205H${x + 10}`} initial={false} animate={{ pathLength: Math.min(1, cables * 2.2), opacity: cables ? 1 : 0 }} transition={{ duration: 0.3 }} />
        ))}
        <motion.path strokeWidth="3.5" d={line(cableY, 110, W - 110)} initial={false} animate={{ pathLength: cables, opacity: cables ? 1 : 0 }} transition={{ duration: 0.3 }} />
      </g>
      <g stroke="var(--foreground)" strokeWidth="1.2">
        {Array.from({ length: Math.floor(TOTAL / 3) + 1 }, (_, i) => {
          const x = LEFT + i * 3 * STEP
          return <line key={i} x1={x} x2={x} y1={cableY(x)} y2={deckY(x)} style={{ opacity: cables > (x - 60) / (W - 120) ? 0.55 : 0, transition: "opacity .4s" }} />
        })}
      </g>

      {Array.from({ length: TOTAL }, (_, i) => {
        const x = LEFT + i * STEP
        const y = deckY(x + STEP / 2)
        const isNew = i >= FUNDED && i < FUNDED + full
        const partial = part > 0 && i === FUNDED + full
        return (
          <g key={i}>
            <rect x={x + 1.4} y={y} width={STEP - 2.8} height="9" rx="1.5" fill="none" stroke="var(--dot)" strokeWidth="1.2" />
            <rect className="plank" data-on={i < built || isNew || partial || undefined} data-new={isNew || partial || undefined} x={x + 1} y={y - 0.5} width={partial ? Math.max(1.5, (STEP - 2) * part) : STEP - 2} height="10" rx="1.5" style={isNew ? { transitionDelay: `${(i - FUNDED) * 35}ms` } : undefined} />
          </g>
        )
      })}

      <motion.g initial={false} animate={{ x: kidsX, y: kidsX < LEFT || kidsX > RIGHT ? 298 : deckY(kidsX) }} transition={{ type: "spring", stiffness: 60, damping: 18 }}>
        {[0, 1, 2, 3].map((i) => <Child key={i} i={i} />)}
      </motion.g>
    </svg>
  )
}

function Panel({ amount, setAmount }: { amount: number; setAmount: (n: number) => void }) {
  const { t, num, aed } = useI18n()
  const donate = useDonate()
  const list = [500, 5000, 25000, GAP]
  return (
    <div className="w-full rounded-2xl border bg-muted p-1 md:w-[25rem]">
      <div className="grid gap-2.5 rounded-xl border bg-background p-3 md:gap-3 md:p-4">
        <Presets list={list} value={amount} onPick={setAmount} />
        <div className="max-md:[@media(max-height:780px)]:hidden"><AmountInput id="bridge-amount" label={t.bridge.custom} value={amount} max={GAP} onChange={setAmount} /></div>
        <Button size="lg" className="group h-11 active:scale-[0.98]" disabled={!amount} onClick={() => donate(project.id, amount)}>
          {fill(t.bridge.go, { amount: aed(amount) })}
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180" />
        </Button>
      </div>
      <p aria-live="polite" className="px-4 py-2.5 text-sm">
        {amount >= GAP ? t.bridge.complete : fill(t.bridge.adds, { n: num(amount / PLANK, 2) })}
      </p>
    </div>
  )
}

export function Bridge() {
  const { t, num, aed } = useI18n()
  const reduced = useReducedMotion()
  const short = useMedia("(max-height: 619px)")
  const phone = useMedia("(max-width: 1023px) and (orientation: portrait)")
  const still = reduced || short
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] })
  const [s, setS] = useState({ stage: 0, cables: 0, built: 0 })
  const [amount, setAmount] = useState(25000)

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = {
      stage: p < 0.26 ? 0 : p < 0.72 ? 1 : 2,
      cables: Math.min(1, Math.round((p / 0.22) * 40) / 40),
      built: Math.round(Math.max(0, Math.min(1, (p - 0.26) / 0.42)) * FUNDED),
    }
    setS((cur) => (cur.stage === next.stage && cur.cables === next.cables && cur.built === next.built ? cur : next))
  })

  const view = still ? { stage: 2, cables: 1, built: FUNDED } : s
  const pan = useTransform(scrollYProgress, [0, 0.26, 0.68, 1], ["0%", "0%", "-46%", "-50%"])
  const given = view.stage === 2 ? amount / PLANK : 0
  const shown = Math.min(TOTAL, view.built + given)
  const label = useMemo(() => fill(t.bridge.scene, { a: FUNDED, b: TOTAL }), [t])
  const stage = t.bridge.stages[view.stage]
  const stageText = (i: number) => {
    const st = t.bridge.stages[i]
    return { title: fill(st.title, { n: num(TOTAL - FUNDED) }), body: st.body }
  }

  return (
    <section ref={track} id="jembatan" className={cn("relative border-y bg-background", !still && "h-[420svh]")}>
      <div className={cn("flex flex-col overflow-hidden pt-8 md:pt-14", still ? "gap-10" : "sticky top-15 h-[calc(100svh-3.75rem)]")}>
        <div className="shell flex flex-wrap items-start justify-between gap-x-10 gap-y-5">
          <div className="min-w-0 flex-1 basis-80">
            <ol className="flex gap-4 text-[15px] font-medium">
              {t.bridge.stages.map((st, i) => (
                <li key={st.word} aria-current={i === view.stage ? "step" : undefined} className={cn("relative pb-1.5 transition-colors duration-300", i === view.stage ? "text-foreground" : "text-muted-foreground")}>
                  {st.word}
                  {i === view.stage && <motion.span layoutId="stage" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand" transition={{ duration: 0.5, ease }} />}
                </li>
              ))}
            </ol>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={stage.word} initial={{ opacity: 0, y: 22, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -14, filter: "blur(6px)" }} transition={{ duration: 0.4, ease }}>
                <h2 className="section-title mt-4 max-w-2xl md:mt-6">{stageText(view.stage).title}</h2>
                <p className={cn("mt-3 max-w-lg text-base leading-relaxed md:mt-4 md:text-lg", view.stage === 2 && "max-md:[@media(max-height:780px)]:hidden")}>{stageText(view.stage).body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence>
            {view.stage === 2 && (
              <motion.div className="w-full md:w-auto" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.55, ease }}>
                <Panel amount={amount} setAmount={setAmount} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-auto">
          {/* on wide screens the figure hangs inside the curve of the cable */}
          <div className={cn("shell flex justify-between gap-4 tabular-nums", phone ? "items-baseline pb-2" : "absolute inset-x-0 top-[16%] flex-col items-center gap-1")}>
            <span className={cn("font-semibold", phone ? "text-2xl tracking-tight md:text-4xl" : "text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.045em]")}>{aed(Math.round(shown * PLANK))}</span>
            <span className="text-sm text-muted-foreground md:text-base">{num(Math.floor(shown))} / {num(TOTAL)} {t.bridge.built}</span>
          </div>
          <div dir="ltr" className="overflow-hidden">
            <motion.div className="mx-auto" style={{ width: phone ? "200%" : "min(100%, calc((100svh - 23.5rem) * 2.98))", x: phone ? (still ? "-50%" : pan) : 0 }}>
              <Scene cables={view.cables} built={view.built} given={given} label={label} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
