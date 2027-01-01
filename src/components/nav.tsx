import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "cn"
import { useDonate } from "@/components/donate"
import { ThemeToggle } from "@/components/theme-toggle"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import type { Lang } from "@/data/copy"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

const langs: Lang[] = ["id", "en", "ar"]
const langName: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English", ar: "العربية" }

function LangSwitch({ clear }: { clear?: boolean }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.nav.lang} className="flex">
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          aria-label={langName[l]}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn("relative h-8 min-w-9 rounded-full px-2 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", clear ? "text-white" : lang === l ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {lang === l && <motion.span layoutId="lang" className="absolute inset-0 rounded-full bg-current/15" transition={{ duration: 0.4, ease }} />}
          <span className="relative uppercase">{l}</span>
        </button>
      ))}
    </div>
  )
}

export function Nav() {
  const { t } = useI18n()
  const donate = useDonate()
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(true)
  const links = [["#proyek", t.nav.projects], ["#jembatan", t.nav.bridge], ["#peta", t.nav.map], ["#tentang", t.nav.about], ["#faq", t.nav.faq]]
  const clear = top && !open

  useEffect(() => {
    const on = () => setTop(scrollY < 40)
    on()
    addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-colors duration-300", clear ? "text-white [--accent-foreground:white] [--accent:oklch(1_0_0/0.16)]" : "bg-background")}>
      <div className="shell flex h-16 items-center gap-2">
        <a href="#top" className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          <Logo className="size-8 shrink-0" />
          <span className="text-base font-bold tracking-tight whitespace-nowrap">Awal Amanah Kita</span>
        </a>
        <nav className="ms-5 hidden items-center lg:flex">
          {links.map(([href, label]) => (
            <Button key={href} asChild variant="ghost" size="sm"><a href={href}>{label}</a></Button>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          <div className="hidden md:block"><LangSwitch clear={clear} /></div>
          <ThemeToggle label={t.nav.theme} />
          <Button className="hidden sm:inline-flex" onClick={() => donate()}>{t.donate}</Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-x-0 top-full overflow-hidden bg-background text-foreground lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="shell grid gap-1 py-4">
              {links.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-md py-2.5 text-2xl font-bold tracking-tight">{label}</a>
              ))}
              <div className="mt-3 flex items-center justify-between gap-3">
                <LangSwitch />
                <Button size="lg" onClick={() => { setOpen(false); donate() }}>{t.donate}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
