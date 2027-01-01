import { useEffect, useState, type ReactNode } from "react"
import { Check, Copy } from "lucide-react"
import { motion } from "motion/react"
import { cn } from "cn"

export const num = (n: number) => n.toLocaleString("id-ID")
export const REGISTRY = "https://farishiddiq.github.io/Yayasan-Awal-Amanah-Kita/r"

export function useCopy() {
  const [done, setDone] = useState<string | null>(null)
  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setDone(null), 1600)
    return () => clearTimeout(timer)
  }, [done])
  const copy = (text: string) => navigator.clipboard.writeText(text).then(() => setDone(text), () => setDone(null))
  return [done, copy] as const
}

export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [done, copy] = useCopy()
  return (
    <button type="button" onClick={() => copy(text)} aria-label={done ? "Tersalin" : label} className={cn("grid size-8 shrink-0 place-items-center rounded-md outline-none transition-colors hover:bg-foreground/8 focus-visible:ring-[3px] focus-visible:ring-ring/50", className)}>
      {done ? <Check className="size-4 text-done" /> : <Copy className="size-4" />}
    </button>
  )
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t py-16 first:border-t-0 md:py-24">
      <h2 className="text-3xl leading-tight font-semibold tracking-[-0.035em] md:text-[2.5rem]">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}

export function Segmented<T extends string>({ id, value, options, onChange, label }: { id: string; value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex">
      {options.map(([k, text]) => (
        <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)} className={cn("relative h-8 rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", value === k ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
          {value === k && <motion.span layoutId={id} className="absolute inset-0 rounded-md border bg-background" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />}
          <span className="relative">{text}</span>
        </button>
      ))}
    </div>
  )
}

/* One documented component: see it, read it, flip it to right-to-left, install it. */
export function Doc({ id, title, when, code, children, wide }: { id: string; title: string; when: string; code: string; children: ReactNode; wide?: boolean }) {
  const [tab, setTab] = useState<"view" | "code">("view")
  const [rtl, setRtl] = useState(false)
  const command = `npx shadcn@latest add ${REGISTRY}/${id}.json`
  return (
    <article id={id} className="lg:scroll-mt-6">
      <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h3>
      <p className="mt-1.5 max-w-2xl text-base leading-relaxed">{when}</p>
      <div className="mt-5 rounded-2xl border bg-muted p-1">
        <div className="flex items-center justify-between gap-2 p-1">
          <Segmented id={`tab-${id}`} label={`Tampilan ${title}`} value={tab} options={[["view", "Tampilan"], ["code", "Kode"]]} onChange={setTab} />
          {tab === "view" ? (
            <button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)} className={cn("h-8 rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", rtl ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>RTL</button>
          ) : (
            <CopyButton text={code} label={`Salin kode ${title}`} />
          )}
        </div>
        <div className="overflow-hidden rounded-xl border bg-background">
          {tab === "view" ? (
            <div dir={rtl ? "rtl" : "ltr"} className="grid min-h-56 grid-cols-[minmax(0,1fr)] place-items-center px-4 py-10 md:px-10">
              <div className={cn("w-full", !wide && "max-w-sm")}>{children}</div>
            </div>
          ) : (
            <pre className="min-h-56 overflow-x-auto p-5 font-mono text-[13px] leading-relaxed"><code>{code}</code></pre>
          )}
        </div>
        <div className="flex items-center gap-2 py-1 ps-3 pe-1">
          <code className="min-w-0 flex-1 truncate font-mono text-[13px]">{command}</code>
          <CopyButton text={command} label={`Salin perintah pasang ${title}`} />
        </div>
      </div>
    </article>
  )
}

/* Contrast is measured from what the browser paints, so it stays true for any theme. */
const pixel = (color: string) => {
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const ctx = c.getContext("2d", { willReadFrequently: true })!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3)
}
const light = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const contrast = (a: string, b: string) => {
  const [x, y] = [light(pixel(a)), light(pixel(b))].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
export const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()

/* Re-reads tokens whenever the theme class or the studio overrides change. */
export function useThemeVersion() {
  const [v, setV] = useState(0)
  useEffect(() => {
    const bump = () => setV((n) => n + 1)
    const mo = new MutationObserver(bump)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    mo.observe(document.head, { childList: true, subtree: true, characterData: true })
    return () => mo.disconnect()
  }, [])
  return v
}
