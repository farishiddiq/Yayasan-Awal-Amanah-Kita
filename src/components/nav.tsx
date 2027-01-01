import { useEffect, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "cn"
import { useDonate } from "@/components/donate"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import type { Lang } from "@/data/copy"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

const langs: Lang[] = ["id", "en", "ar"]
const langName: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English", ar: "العربية" }

function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.nav.lang} className="flex rounded-md border p-0.5">
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          aria-label={langName[l]}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn("relative h-7 min-w-8 rounded-[5px] px-1.5 text-[13px] font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", lang === l ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {lang === l && <motion.span layoutId="lang" className="absolute inset-0 rounded-[5px] bg-foreground/8" transition={{ duration: 0.4, ease }} />}
          <span className="relative uppercase">{l}</span>
        </button>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const { t } = useI18n()
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const flip = () => {
      const dark = root.classList.toggle("dark")
      try {
        localStorage.setItem("theme", dark ? "dark" : "light")
      } catch {
        /* not essential */
      }
    }
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip()
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document
      .startViewTransition(flip)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {})
  }
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={t.nav.theme}>
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  )
}

export function Nav() {
  const { t } = useI18n()
  const donate = useDonate()
  const [open, setOpen] = useState(false)
  const links = [
    ["#peta", t.nav.map],
    ["#jembatan", t.nav.bridge],
    ["#program", t.nav.programs],
    ["#proyek", t.nav.projects],
    ["#faq", t.nav.faq],
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="shell flex h-15 items-center gap-2">
        <a href="#top" className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          <Logo className="size-8 shrink-0" />
          <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">Awal Amanah Kita</span>
        </a>
        <nav className="ms-5 hidden items-center lg:flex">
          {links.map(([href, label]) => (
            <Button key={href} asChild variant="ghost" size="sm"><a href={href}>{label}</a></Button>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          <div className="hidden md:block"><LangSwitch /></div>
          <ThemeToggle />
          <Button className="hidden sm:inline-flex" onClick={() => donate()}>{t.donate}</Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-x-0 top-full overflow-hidden border-b bg-background lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="shell grid gap-1 py-4">
              {links.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-md py-2.5 text-xl font-medium tracking-tight">{label}</a>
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
