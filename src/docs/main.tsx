import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import { ArrowUpRight } from "lucide-react"
import { motion, MotionConfig } from "motion/react"
import { cn } from "cn"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Board, Studio } from "@/docs/board"
import { componentList, Components } from "@/docs/components"
import { Colour, Motion, Principles, Shape, Typography, Voice } from "@/docs/foundations"
import { CopyButton, REGISTRY, Section } from "@/docs/parts"
import "../index.css"

const groups: [string, string[][]][] = [
  ["Fondasi", [["prinsip", "Prinsip"], ["tema", "Studio tema"], ["warna", "Warna"], ["tipografi", "Tipografi"], ["bentuk", "Bentuk"], ["gerak", "Gerak"], ["bahasa", "Bahasa"]]],
  ["Komponen", componentList],
  ["Mulai", [["pasang", "Pasang"]]],
]
const ids = groups.flatMap(([, items]) => items.map(([id]) => id))

function useActive() {
  const [active, setActive] = useState("")
  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      let now = ""
      for (const id of ids) if ((document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.35) now = id
      setActive(now)
    }
    const on = () => { raf ||= requestAnimationFrame(read) }
    read()
    addEventListener("scroll", on, { passive: true })
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf) }
  }, [])
  return active
}

function App() {
  const active = useActive()
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay } })
  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="shell flex h-15 items-center gap-2">
          <a href="#top" className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"><Logo className="size-8 shrink-0" /><span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">Design System</span></a>
          <div className="ms-auto flex items-center gap-1.5">
            <ThemeToggle label="Ganti tema" />
            <Button asChild variant="outline" className="hidden sm:inline-flex"><a href="https://github.com/farishiddiq/Yayasan-Awal-Amanah-Kita">GitHub<ArrowUpRight /></a></Button>
            <Button asChild><a href={import.meta.env.BASE_URL}>Lihat situsnya</a></Button>
          </div>
        </div>
      </header>

      <div id="top" className="relative">
        <div aria-hidden className="dotgrid absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(#000,transparent)]" />
        <div className="shell relative pt-14 pb-16 md:pt-20 md:pb-24">
          <motion.h1 {...rise(0)} className="max-w-4xl text-[clamp(2.5rem,1.1rem+5.2vw,4.75rem)] leading-[1.03] font-semibold tracking-[-0.045em]">Philanthropy Design System</motion.h1>
          <motion.p {...rise(0.08)} className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">Komponen dan aturan untuk menerima, mencatat, dan memperlihatkan donasi. Ubah nominalnya, dan lihat semuanya ikut bergerak.</motion.p>
          <motion.div {...rise(0.16)} className="mt-10"><Board /></motion.div>
        </div>
      </div>

      <div className="sticky top-15 z-30 border-y bg-background lg:hidden">
        <div className="shell flex h-12 items-center gap-3">
          <label htmlFor="jump" className="text-sm text-muted-foreground">Lompat ke</label>
          <select id="jump" value={active} onChange={(e) => document.getElementById(e.target.value)?.scrollIntoView()} className="h-9 min-w-0 flex-1 rounded-md bg-background text-base font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
            <option value="" disabled>Pilih bagian</option>
            {groups.map(([group, items]) => <optgroup key={group} label={group}>{items.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</optgroup>)}
          </select>
        </div>
      </div>

      <div className="shell lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="Isi" className="sticky top-15 hidden max-h-[calc(100svh-3.75rem)] self-start overflow-y-auto py-10 [scrollbar-width:none] lg:block">
          {groups.map(([group, items]) => (
            <div key={group} className="mb-6">
              <p className="mb-1.5 px-2.5 text-sm font-semibold">{group}</p>
              {items.map(([id, label]) => (
                <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={cn("relative block rounded-md px-2.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", active === id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {active === id && <motion.span layoutId="doc-nav" className="absolute inset-0 rounded-md bg-muted" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />}
                  <span className="relative">{label}</span>
                </a>
              ))}
            </div>
          ))}
        </nav>
        <main className="min-w-0">
          <Principles />
          <Section id="tema" title="Pakai warna yayasan Anda" intro="Geser, dan seluruh halaman ini ikut berubah. Sistem menggelapkan warnanya sampai kontrasnya lolos, dan memberi tahu kalau mirip dengan warna status."><Studio /></Section>
          <Colour />
          <Typography />
          <Shape />
          <Motion />
          <Voice />
          <Components />
          <Section id="pasang" title="Pasang dalam satu perintah" intro="Butuh proyek React dengan Tailwind CSS v4 dan shadcn/ui. Token warna ikut terpasang bersama komponen pertama.">
            <div className="grid gap-4">
              {[["Mulai dari proyek shadcn/ui", "npx shadcn@latest init"], ["Tambahkan komponen", `npx shadcn@latest add ${REGISTRY}/pledge-panel.json`]].map(([label, cmd]) => (
                <div key={cmd} className="rounded-2xl border bg-muted p-1">
                  <p className="px-3 py-2 text-[15px] font-medium">{label}</p>
                  <div className="flex items-center gap-2 rounded-xl border bg-background py-2 ps-4 pe-2"><code className="min-w-0 flex-1 font-mono text-sm break-all">{cmd}</code><CopyButton text={cmd} label="Salin perintah" /></div>
                </div>
              ))}
            </div>
          </Section>
        </main>
      </div>
      <footer className="border-t"><div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-8 text-sm text-muted-foreground"><p>© {new Date().getFullYear()} Yayasan Awal Amanah Kita</p><p>Data proyek dari situs yayasan. Gambar adalah ilustrasi.</p></div></footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
