import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { Check, Copy as CopyIcon, Mail } from "lucide-react"
import { Bar } from "@/components/status"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { openProjects, projects } from "@/data/projects"
import { site } from "@/data/site"
import { useI18n } from "@/lib/i18n"
import { cn } from "cn"

type Open = (projectId?: string, amount?: number) => void
const Ctx = createContext<Open>(() => {})
export const useDonate = () => useContext(Ctx)

export const presets = [500, 1000, 5000, 25000]

export function Presets({ value, onPick, className, list = presets }: { value: number; onPick: (n: number) => void; className?: string; list?: number[] }) {
  const { num } = useI18n()
  return (
    <div className={cn("grid grid-cols-4 gap-1.5", className)}>
      {list.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={value === n}
          onClick={() => onPick(n)}
          className={cn(
            "h-10 rounded-md border text-sm font-medium tabular-nums transition-[background,color,border-color,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95",
            value === n ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-accent"
          )}
        >
          {num(n)}
        </button>
      ))}
    </div>
  )
}

export function AmountInput({ value, onChange, max, label, id }: { value: number; onChange: (n: number) => void; max: number; label: string; id: string }) {
  const { num } = useI18n()
  return (
    <div className="flex h-10 items-center rounded-md border bg-background ps-3 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
      <span className="text-sm text-muted-foreground" aria-hidden>AED</span>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input
        id={id}
        inputMode="numeric"
        placeholder={label}
        value={value ? num(value) : ""}
        onChange={(e) => onChange(Math.min(max, Number(e.target.value.replace(/\D/g, "").slice(0, 9))))}
        className="h-full w-full min-w-0 bg-transparent px-2 text-base tabular-nums outline-none placeholder:text-muted-foreground md:text-sm"
      />
    </div>
  )
}

export function DonateProvider({ children }: { children: ReactNode }) {
  const { t, lang, num, aed } = useI18n()
  const [open, setOpen] = useState(false)
  const [id, setId] = useState(openProjects[0].id)
  const [amount, setAmount] = useState(1000)
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")

  const show = useCallback<Open>((projectId, n) => {
    if (projectId && openProjects.some((p) => p.id === projectId)) setId(projectId)
    if (n) setAmount(n)
    setState("idle")
    setOpen(true)
  }, [])

  useEffect(() => {
    if (state === "idle") return
    const timer = setTimeout(() => setState("idle"), 2400)
    return () => clearTimeout(timer)
  }, [state])

  const project = projects.find((p) => p.id === id)!
  const gap = project.target - project.raised
  const give = Math.min(amount, gap)
  const now = (project.raised / project.target) * 100
  const extra = (give / project.target) * 100

  const plan = useMemo(
    () => [site.name, `${t.dialog.project}: ${project.title[lang]} (${project.id})`, `${t.dialog.amount}: ${num(give)}`].join("\n"),
    [t, project, lang, num, give]
  )

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(plan)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  return (
    <Ctx.Provider value={show}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92svh] gap-5 overflow-y-auto rounded-2xl sm:max-w-md" closeLabel={t.dialog.close}>
          <DialogHeader className="text-start sm:text-start">
            <DialogTitle className="text-xl tracking-tight">{t.dialog.title}</DialogTitle>
            <DialogDescription>{t.dialog.sub}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-2">
            <label htmlFor="donate-project" className="text-sm font-medium">{t.dialog.project}</label>
            <select
              id="donate-project"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm"
            >
              {openProjects.map((p) => (
                <option key={p.id} value={p.id}>{p.title[lang]}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium">{t.dialog.amount}</span>
            <Presets value={amount} onPick={setAmount} />
            <AmountInput id="donate-amount" label={t.bridge.custom} value={give} onChange={setAmount} max={gap} />
          </div>

          <div className="grid gap-3 rounded-xl border bg-muted p-4 text-sm">
            <div className="flex justify-between gap-4">
              <span>{t.dialog.after}</span>
              <strong className="font-semibold tabular-nums">{num(now + extra, 2)}%</strong>
            </div>
            <Bar key={id} value={now} extra={extra} status={project.status} />
            <div className="flex justify-between gap-4 text-muted-foreground">
              <span>{t.dialog.left}</span>
              <span className="tabular-nums">{aed(gap - give)}</span>
            </div>
          </div>

          <div className="grid gap-3">
            <Button size="lg" className="h-11" disabled={!give} onClick={copyPlan}>
              {state === "copied" ? <Check /> : <CopyIcon />}
              <span aria-live="polite">{state === "copied" ? t.dialog.copied : state === "failed" ? t.dialog.failed : t.dialog.copy}</span>
            </Button>
            {site.email && (
              <Button asChild size="lg" variant="outline" className="h-11">
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.dialog.title)}&body=${encodeURIComponent(plan)}`}><Mail />{t.dialog.email}</a>
              </Button>
            )}
            <p className="text-sm text-muted-foreground">{t.dialog.note}</p>
          </div>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  )
}
