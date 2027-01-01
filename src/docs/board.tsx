import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { FundLedger } from "@/components/kit/fund-ledger"
import { FundingBar } from "@/components/kit/funding-bar"
import { CountUp } from "@/components/kit/impact-stat"
import { PlankProgress } from "@/components/kit/plank-progress"
import { PledgePanel } from "@/components/kit/pledge-panel"
import { StatusBadge } from "@/components/kit/status-badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/data/projects"
import { contrast, num, useCopy } from "@/docs/parts"

const project = projects[0]
const GAP = project.target - project.raised
const PLANK = 5000
const split = [["Konstruksi dan material", 0.62], ["Transportasi dan logistik", 0.18], ["Tenaga kerja lokal", 0.14], ["Administrasi", 0.06]] as const

/* One amount drives every component here: the system in a single gesture. */
export function Board() {
  const [amount, setAmount] = useState(25000)
  const [sent, setSent] = useState(false)
  const total = project.raised + amount
  const done = amount >= GAP
  return (
    <div className="grid gap-3 rounded-[2rem] bg-muted p-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col rounded-3xl bg-card p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold tracking-tight">{project.title.id}</h2>
          <StatusBadge status={done ? "done" : "running"}>{done ? "Dana terpenuhi" : "Berjalan"}</StatusBadge>
        </div>
        <p className="mt-8 text-[clamp(2.5rem,1.2rem+4.4vw,4.75rem)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap"><CountUp value={total} prefix="AED " /></p>
        <p className="mt-3 text-base text-muted-foreground">dari kebutuhan AED {num(project.target)}</p>
        <div className="mt-auto pt-12">
          <PlankProgress total={project.target / PLANK} filled={project.raised / PLANK} pledged={amount / PLANK} className="h-24 md:h-40" label={`${num(Math.floor(total / PLANK))} dari ${num(project.target / PLANK)} papan`} />
          <div className="mt-5"><FundingBar raised={project.raised} pledged={amount} target={project.target} status={done ? "done" : "running"} label="Progres pendanaan" /></div>
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-3">
        <PledgePanel
          id="board-amount"
          presets={[500, 5000, 25000, GAP]}
          value={amount}
          onChange={(n) => { setAmount(n); setSent(false) }}
          max={GAP}
          inputLabel="Nominal lain"
          cta={sent ? "Ini hanya contoh" : `Titipkan AED ${num(amount)}`}
          onSubmit={() => setSent(true)}
          impact={done ? "Jembatannya tersambung." : `Menambah ${(amount / PLANK).toLocaleString("id-ID", { maximumFractionDigits: 2 })} papan.`}
        />
        <div className="rounded-3xl bg-card p-4 md:p-5">
          <FundLedger totalLabel="Total (pembagian contoh)" items={split.map(([label, part]) => ({ label, amount: Math.round(total * part) }))} />
        </div>
      </div>
    </div>
  )
}

const brands = [["Merah", 25], ["Magenta", 350], ["Ungu", 300], ["Nila", 270], ["Toska", 190]] as const
const distance = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))

/* Keeps the chosen hue and darkens it just enough to stay readable as text on white. */
const readable = (hue: number) => {
  let l = 0.52
  while (l > 0.3 && contrast(`oklch(${l.toFixed(2)} 0.19 ${hue})`, "white") < 4.5) l -= 0.01
  return `oklch(${l.toFixed(2)} 0.19 ${hue})`
}

export function Studio() {
  const [hue, setHue] = useState(25)
  const [radius, setRadius] = useState(14)
  const [done, copy] = useCopy()
  const changed = hue !== 25 || radius !== 14
  const day = readable(hue)
  const night = `oklch(0.7 0.16 ${hue})`
  const css = `:root {\n  --brand: ${day};\n  --ring: ${day};\n  --radius: ${radius / 16}rem;\n}\n.dark {\n  --brand: ${night};\n  --ring: ${night};\n}`
  const ratio = [["Terang", contrast(day, "white")], ["Gelap", contrast(night, "oklch(0.19 0.025 162)")]] as const
  const clash = distance(hue, 152) < 32 ? "Selesai" : distance(hue, 65) < 32 ? "Perencanaan" : distance(hue, 235) < 32 ? "Berjalan" : null

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      {changed && <style>{css}</style>}
      <div className="grid content-start gap-7">
        <div>
          <div className="flex justify-between text-base"><label htmlFor="hue" className="font-medium">Warna merek</label><output htmlFor="hue" className="tabular-nums">{hue}°</output></div>
          <input id="hue" type="range" min={0} max={359} value={hue} onChange={(e) => setHue(+e.target.value)} className="mt-3 h-7 w-full cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-neutral-900 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-neutral-900" style={{ background: `linear-gradient(90deg in oklch, ${Array.from({ length: 13 }, (_, i) => `oklch(0.62 0.17 ${i * 30})`).join(",")})` }} />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {brands.map(([name, h]) => (
              <Button key={name} size="sm" variant={hue === h ? "default" : "outline"} aria-pressed={hue === h} onClick={() => setHue(h)}>
                <span aria-hidden className="size-2.5 rounded-full" style={{ background: `oklch(0.62 0.18 ${h})` }} />{name}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <div className="flex justify-between text-base"><label htmlFor="radius" className="font-medium">Sudut</label><output htmlFor="radius" className="tabular-nums">{radius}px</output></div>
          <input id="radius" type="range" min={0} max={24} value={radius} onChange={(e) => setRadius(+e.target.value)} className="mt-3 h-7 w-full cursor-pointer accent-foreground" />
        </div>
      </div>
      <div className="flex flex-col">
        <dl className="grid gap-3 text-base">
          {ratio.map(([mode, r]) => (
            <div key={mode} className="flex items-baseline justify-between gap-4 border-b pb-3">
              <dt>Kontras di latar {mode.toLowerCase()}</dt>
              <dd className="font-medium tabular-nums">{r.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} : 1, {r >= 4.5 ? "lolos AA" : "kurang untuk teks"}</dd>
            </div>
          ))}
        </dl>
        <p aria-live="polite" className="mt-4 min-h-[3lh] text-base leading-relaxed">
          {clash ? `Terlalu dekat dengan warna status "${clash}". Donatur bisa salah baca keadaan proyek, jadi geser warnanya.` : "Cukup jauh dari warna status, jadi merek dan keadaan proyek tidak tertukar."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => copy(css)}>{done ? <Check /> : <Copy />}{done ? "Tersalin" : "Salin CSS"}</Button>
          <Button variant="outline" disabled={!changed} onClick={() => { setHue(25); setRadius(14) }}>Kembalikan</Button>
        </div>
      </div>
    </div>
  )
}
