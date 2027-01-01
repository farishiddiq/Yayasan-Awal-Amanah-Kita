import { useMemo, useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react"
import { cn } from "cn"
import { useDonate } from "@/components/donate"
import { PledgePanel } from "@/components/kit/pledge-panel"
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
/* A rolling ridge line, closed down to the river. */
const ridge = (top: number, swing: number, phase: number) => {
  let d = `M-440 ${H}`
  for (let x = -440; x <= W + 440; x += 20) d += `L${x} ${(top + Math.sin(x / 170 + phase) * swing + Math.sin(x / 67 + phase * 2) * swing * 0.35).toFixed(1)}`
  return `${d}L${W + 440} ${H}Z`
}
const FAR = ridge(196, 40, 1.1)
const NEAR = ridge(262, 24, 3.4)
const trees = [[-360, 34], [-290, 26], [-205, 38], [-130, 28], [-58, 34], [W + 60, 36], [W + 138, 27], [W + 210, 38], [W + 300, 30], [W + 372, 36]]

function Child({ i }: { i: number }) {
  return (
    <g transform={`translate(${-i * 21} 0)`}>
      <g style={{ animation: `bob 0.9s ${i * 0.17}s ease-in-out infinite` }}>
        <path d="M-3 -11V0M3 -11V0" stroke="var(--skin)" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="-10" y="-27" width="7" height="12" rx="3" fill="oklch(0.36 0.07 255)" />
        <rect x="-5.5" y="-29" width="11" height="14" rx="3.5" fill="white" />
        <rect x="-5.5" y="-16.5" width="11" height="8" rx="2" fill="oklch(0.52 0.19 25)" />
        <circle cy="-35" r="5" fill="var(--skin)" />
        <path d="M-5.3 -35.5a5.3 5.3 0 0 1 10.6 0z" fill="oklch(0.22 0.02 60)" />
      </g>
    </g>
  )
}

function Scene({ stage, cables, built, given, label }: { stage: number; cables: number; built: number; given: number; label: string }) {
  const full = Math.floor(given)
  const part = given - full
  const walked = Math.min(TOTAL, built + full)
  const arrived = built >= FUNDED && given >= TOTAL - FUNDED
  const kidsX = arrived ? RIGHT + 92 : built < 8 ? 156 : LEFT + walked * STEP - 14

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible" role="img" aria-label={label}>
      {/* the sun climbs as the village gets closer to its bridge */}
      <motion.circle cx={W * 0.79} r="40" fill="var(--sun)" initial={false} animate={{ cy: [218, 128, 46][stage] }} transition={{ duration: 1.6, ease }} />
      <path d={FAR} fill="var(--hill-far)" />
      <path d={NEAR} fill="var(--hill-near)" />
      <rect x="-440" y="392" width={W + 880} height={H - 392} fill="var(--river)" />
      <g fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="34 62">
        {[412, 430, 449].map((y, i) => <path key={y} d={`M${250 + i * 31} ${y}H${W - 250}`} style={{ animation: `flow ${5 + i * 1.6}s linear infinite` }} />)}
      </g>
      {[false, true].map((flip) => (
        <path key={String(flip)} transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined} fill="var(--bank)" d={`M-440 298H150C196 298 196 330 206 368C214 400 236 420 262 ${H}H-440Z`} />
      ))}
      <g>
        {trees.map(([x, r]) => <g key={x}><rect x={x - 3} y={298 - r * 1.3} width="6" height={r * 1.3} fill="var(--wood)" /><ellipse cx={x} cy={298 - r * 1.75} rx={r} ry={r * 1.12} fill="var(--leaf)" /></g>)}
      </g>

      {/* home on one bank, school on the other */}
      <path d="M24 298V262H78V298Z" fill="var(--wall)" /><path d="M12 265L51 234L90 265Z" fill="var(--roof)" /><path d="M44 298V277H58V298Z" fill="var(--wood)" />
      <path d={`M${W - 96} 298V254H${W - 12}V298Z`} fill="var(--wall)" /><path d={`M${W - 108} 257L${W - 54} 224L${W} 257Z`} fill="var(--roof)" />
      <path d={`M${W - 62} 298V273H${W - 46}V298Z`} fill="var(--wood)" /><path d={`M${W - 86} 266h14v12h-14zM${W - 36} 266h14v12h-14z`} fill="var(--river)" />
      <path d={`M${W - 54} 226V184`} stroke="var(--rope)" strokeWidth="2.5" />
      <path d={`M${W - 54} 184h27v9h-27z`} fill="oklch(0.55 0.2 25)" /><path d={`M${W - 54} 193h27v9h-27z`} fill="white" />

      <g stroke="var(--rope)" fill="none" strokeLinecap="round">
        {[T1, T2].map((x) => (
          <motion.path key={x} strokeWidth="7" d={`M${x - 13} 428L${x - 7} ${TOP - 6}M${x + 13} 428L${x + 7} ${TOP - 6}M${x - 9} 130H${x + 9}M${x - 10} 205H${x + 10}`} initial={false} animate={{ pathLength: Math.min(1, cables * 2.2), opacity: cables ? 1 : 0 }} transition={{ duration: 0.3 }} />
        ))}
        <motion.path strokeWidth="3.5" d={line(cableY, 110, W - 110)} initial={false} animate={{ pathLength: cables, opacity: cables ? 1 : 0 }} transition={{ duration: 0.3 }} />
      </g>
      <g stroke="var(--rope)" strokeWidth="1.4">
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
            <rect x={x + 1.4} y={y} width={STEP - 2.8} height="9" rx="1.5" fill="white" fillOpacity="0.28" stroke="white" strokeOpacity="0.75" strokeWidth="1" />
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
  return (
    <PledgePanel
      id="bridge-amount"
      presets={[500, 5000, 25000, GAP]}
      value={amount}
      onChange={setAmount}
      max={GAP}
      format={num}
      inputLabel={t.bridge.custom}
      inputClassName="max-md:[@media(max-height:780px)]:hidden"
      cta={fill(t.bridge.go, { amount: aed(amount) })}
      onSubmit={() => donate(project.id, amount)}
      impact={amount >= GAP ? t.bridge.complete : fill(t.bridge.adds, { n: num(amount / PLANK, 2) })}
    />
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
    <section ref={track} id="jembatan" className={cn("relative text-foreground transition-colors duration-[1400ms] [--skin:oklch(0.56_0.08_50)]", view.stage === 0 ? "bg-[var(--dawn)]" : "bg-[var(--sky)]", !still && "h-[420svh]")}>
      <div className={cn("flex flex-col overflow-hidden pt-8 md:pt-14", still ? "gap-10" : "sticky top-16 h-[calc(100svh-4rem)]")}>
        <div className="shell flex flex-wrap items-start justify-between gap-x-10 gap-y-5">
          <div className="min-w-0 flex-1 basis-80">
            <ol className="flex gap-5 text-base font-bold">
              {t.bridge.stages.map((st, i) => (
                <li key={st.word} aria-current={i === view.stage ? "step" : undefined} className={cn("relative pb-1.5 transition-opacity duration-300", i === view.stage ? "opacity-100" : "opacity-60")}>
                  {st.word}
                  {i === view.stage && <motion.span layoutId="stage" className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-brand" transition={{ duration: 0.5, ease }} />}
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
              <motion.div className="w-full md:w-[25rem]" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.55, ease }}>
                <Panel amount={amount} setAmount={setAmount} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-auto">
          {/* on wide screens the figure hangs inside the curve of the cable */}
          <div className={cn("shell flex justify-between gap-4 tabular-nums", phone ? "items-baseline pb-2" : "absolute inset-x-0 top-[16%] flex-col items-center gap-1")}>
            <span className={cn("font-extrabold [word-spacing:0.06em]", phone ? "text-2xl tracking-tight md:text-4xl" : "text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.045em]")}>{aed(Math.round(shown * PLANK))}</span>
            <span className="text-sm font-medium md:text-base">{num(Math.floor(shown))} / {num(TOTAL)} {t.bridge.built}</span>
          </div>
          <div dir="ltr" className="overflow-hidden">
            <motion.div className="mx-auto" style={{ width: phone ? "200%" : "min(100%, calc((100svh - 23.5rem) * 2.98))", x: phone ? (still ? "-50%" : pan) : 0 }}>
              <Scene stage={view.stage} cables={view.cables} built={view.built} given={given} label={label} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
