import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useDonate } from "@/components/donate"
import { Explorer } from "@/components/explorer"
import { Button } from "@/components/ui/button"
import { fill } from "@/data/copy"
import { thumb, totals } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

const shots = ["hero", "sumur-sumba", "hijau", "kesejahteraan", "jembatan-hutan"]

/* A small window in the headline that keeps changing place. */
function Window() {
  const still = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (still) return
    const timer = setInterval(() => setI((n) => (n + 1) % shots.length), 2600)
    return () => clearInterval(timer)
  }, [still])
  return (
    <motion.span
      aria-hidden
      className="relative mx-[0.12em] inline-block h-[0.78em] overflow-hidden rounded-full bg-muted align-[-0.08em]"
      initial={{ width: still ? "1.7em" : "0em" }}
      animate={{ width: "1.7em" }}
      transition={{ duration: 1, ease, delay: 0.55 }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={shots[i]}
          src={thumb(shots[i])}
          alt=""
          className="absolute inset-0 size-full object-cover"
          initial={{ y: "100%", scale: 1.3 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: "-60%" }}
          transition={{ duration: 0.9, ease }}
        />
      </AnimatePresence>
    </motion.span>
  )
}

function Words({ text, from }: { text: string; from: number }) {
  return text.split(" ").map((w, i) => (
    <span key={`${w}${i}`}>
      <motion.span
        className="inline-block"
        initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease, delay: 0.1 + (from + i) * 0.07 }}
      >
        {w}
      </motion.span>{" "}
    </span>
  ))
}

export function Hero() {
  const { t, lang } = useI18n()
  const donate = useDonate()
  const still = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 0.25"] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [still ? 0 : 16, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.94, 1])
  const [a, b, c] = t.hero.title

  return (
    <section id="top" className="relative overflow-x-clip">
      <div aria-hidden className="dotgrid absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(#000,transparent)]" />
      <div className="shell relative flex flex-col items-center pt-14 text-center md:pt-20">
        <motion.a
          href="#peta"
          className="group flex items-center gap-2 rounded-full border bg-background py-1.5 ps-4 pe-1.5 text-sm font-medium"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {fill(t.hero.badge, { n: totals.projects, p: totals.provinces })}
          <span className="grid size-6 place-items-center rounded-full bg-muted transition-transform duration-300 group-hover:translate-y-0.5"><ArrowDown className="size-3.5" /></span>
        </motion.a>

        <h1 key={lang} className="mt-6 max-w-5xl text-[clamp(2.5rem,1.1rem+5.2vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
          <Words text={a} from={0} />
          <br className="hidden md:block" />
          <Words text={b} from={a.split(" ").length} />
          <Window />{" "}
          <Words text={c} from={a.split(" ").length + 2} />
        </h1>

        <motion.p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.5 }}>
          {t.hero.sub}
        </motion.p>
        <motion.div className="mt-8 flex flex-wrap justify-center gap-2.5" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.62 }}>
          <Button size="lg" className="group h-11 px-4 text-[15px] sm:px-5 active:scale-[0.97]" onClick={() => donate()}>
            {t.donate}
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 px-4 text-[15px] sm:px-5 active:scale-[0.97]"><a href="#jembatan">{t.hero.cta2}</a></Button>
        </motion.div>
      </div>

      <div ref={frame} id="peta" className="shell relative mt-14 [perspective:1400px] md:mt-16">
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.5 }}>
          <motion.div style={{ rotateX, scale, transformOrigin: "50% 0%" }}>
            <Explorer />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
