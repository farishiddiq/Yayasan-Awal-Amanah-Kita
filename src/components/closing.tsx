import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useDonate } from "@/components/donate"
import { Logo } from "@/components/logo"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { fill } from "@/data/copy"
import { img, openProjects } from "@/data/projects"
import { site } from "@/data/site"
import { useI18n } from "@/lib/i18n"
import { ease, Reveal } from "@/lib/motion"

export function Trust() {
  const { t } = useI18n()
  const still = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-8%", "8%"])
  return (
    <section className="shell grid gap-10 py-28 md:py-36 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <div ref={ref} className="relative aspect-4/3 overflow-hidden rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[34rem]">
          <motion.img src={img("beasiswa-mentari")} alt="" loading="lazy" className="absolute -inset-y-[9%] inset-x-0 h-[118%] w-full object-cover" style={{ y }} />
        </div>
      </Reveal>
      <div className="flex flex-col justify-center">
        <Reveal><h2 className="section-title">{t.trust.title}</h2></Reveal>
        <div className="mt-10 grid gap-9">
          {t.trust.items.map((item, i) => (
            <Reveal key={item.title} delay={0.08 * (i + 1)}>
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{item.title}</h3>
              <p className="mt-2 max-w-md text-lg leading-relaxed text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useI18n()
  return (
    <section id="faq" className="shell grid gap-8 pb-28 md:pb-36 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <Reveal><h2 className="section-title">{t.faq.title}</h2></Reveal>
      <Reveal delay={0.1}>
        <Accordion type="single" collapsible defaultValue="0" className="rounded-2xl border bg-muted p-1">
          {t.faq.items.map((f, i) => (
            <AccordionItem key={i} value={String(i)} className="mb-1 rounded-xl border bg-background px-5 last:mb-0 last:border-b">
              <AccordionTrigger className="py-5 text-start text-base font-medium hover:no-underline md:text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-xl pb-5 text-base leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  )
}

export function FinalCta() {
  const { t, num } = useI18n()
  const donate = useDonate()
  const still = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] })
  const clipPath = useTransform(scrollYProgress, [0, 1], still ? ["inset(0% 0% round 0px)", "inset(0% 0% round 0px)"] : ["inset(8% 14% round 28px)", "inset(0% 0% round 0px)"])
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 1.18, 1])
  return (
    <section ref={ref} className="relative">
      <motion.div className="relative flex min-h-[86svh] items-end overflow-hidden" style={{ clipPath }}>
        <motion.img src={img("hero")} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" style={{ scale }} />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />
        <div className="shell relative flex flex-wrap items-end justify-between gap-8 pt-40 pb-12 text-white md:pb-20">
          <div>
            <motion.h2 initial="down" whileInView="up" viewport={{ once: true, amount: 0.3 }} className="text-[clamp(2.5rem,1rem+5.6vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
              {t.cta.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em]">
                  <motion.span className="block" variants={{ down: { y: still ? 0 : "115%" }, up: { y: 0 } }} transition={{ duration: 1, ease, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
                </span>
              ))}
            </motion.h2>
            <p className="mt-3 max-w-md text-lg">{fill(t.cta.body, { n: num(openProjects.length) })}</p>
          </div>
          <Button size="lg" className="group h-12 bg-white px-6 text-base text-black hover:bg-white/90 active:scale-[0.97]" onClick={() => donate()}>
            {t.donate}
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180" />
          </Button>
        </div>
      </motion.div>
    </section>
  )
}

export function Footer() {
  const { t } = useI18n()
  const links = [["#peta", t.nav.map], ["#jembatan", t.nav.bridge], ["#program", t.nav.programs], ["#proyek", t.nav.projects], ["#faq", t.nav.faq]]
  return (
    <footer className="overflow-hidden">
      <div className="shell grid gap-10 pt-16 md:grid-cols-[1.6fr_1fr_1fr] md:pt-20">
        <div>
          <Logo className="size-11" />
          <p className="mt-4 text-lg font-medium tracking-tight">{site.name}</p>
        </div>
        <nav aria-label={t.footer.explore} className="grid content-start gap-2.5 text-[15px]">
          <h2 className="font-semibold">{t.footer.explore}</h2>
          {links.map(([href, label]) => <a key={href} href={href} className="w-fit text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}
        </nav>
        <address className="grid content-start gap-2.5 text-[15px] text-muted-foreground not-italic">
          <h2 className="font-semibold text-foreground">{t.footer.contact}</h2>
          {site.phone && <a dir="ltr" href={`tel:${site.phone.replace(/\s/g, "")}`} className="w-fit transition-colors hover:text-foreground">{site.phone}</a>}
          {site.email && <a href={`mailto:${site.email}`} className="w-fit transition-colors hover:text-foreground">{site.email}</a>}
          {site.address && <p>{site.address}</p>}
        </address>
      </div>
      <div className="shell mt-14 flex flex-wrap justify-between gap-x-8 gap-y-1 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {site.name}. {t.footer.rights}</p>
        <p>{t.footer.note}</p>
      </div>
      <motion.div aria-hidden dir="ltr" initial="down" whileInView="up" viewport={{ once: true, amount: 0.3 }} className="mt-6 flex justify-center overflow-hidden px-3 text-[12.2vw] leading-[0.95] font-semibold tracking-[-0.06em] whitespace-nowrap select-none">
        {[..."Awal Amanah Kita"].map((c, i) => (
          <motion.span key={i} className="inline-block whitespace-pre" variants={{ down: { y: "100%" }, up: { y: "6%" } }} transition={{ duration: 1, ease, delay: i * 0.03 }}>{c}</motion.span>
        ))}
      </motion.div>
    </footer>
  )
}
