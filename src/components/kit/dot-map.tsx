import { useEffect, useMemo, useRef, useState } from "react"
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react"
import { cn } from "cn"
import { geo } from "@/components/kit/indonesia-dots"

export interface MapPin {
  id: string
  lat: number
  lng: number
  label: string
  color: string
}

const ease = [0.16, 1, 0.3, 1] as const
const COLS = 139
const ROWS = 54
const col = (p: { lng: number }) => (p.lng - geo.lng0) / geo.step + 1
const row = (p: { lat: number }) => (geo.lat0 - p.lat) / geo.step + 1

/* West to east, so that the plain dot grid folds into the islands instead of scrambling. */
const dots = [...geo.dots].sort((a, b) => a[0] - b[0] || a[1] - b[1])
const gridRows = Math.round(Math.sqrt((dots.length * ROWS) / COLS))
const gridCols = Math.ceil(dots.length / gridRows)
const smooth = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

interface Props {
  pins: MapPin[]
  selected: string
  /* Pins outside this set step back. Leave it out to show all. */
  shown?: Set<string>
  onSelect: (id: string) => void
}

export function DotMap({ pins, selected: selectedId, shown, onSelect }: Props) {
  const selected = pins.find((p) => p.id === selectedId) ?? pins[0]
  const { lat, lng } = selected
  const still = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const seen = useInView(box, { once: true, amount: 0.25 })
  const [width, setWidth] = useState(0)
  const x = useMotionValue(0)
  const wake = useRef<(reason?: "ripple") => void>(() => {})
  const target = useRef({ lat, lng })

  const zoom = width && width < 600 ? 2.1 : 1
  const layer = width * zoom
  const cell = layer / COLS

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])

  /* On a phone the map is larger than the screen and glides to the chosen project. */
  useEffect(() => {
    if (!width) return
    const to = Math.max(width - layer, Math.min(0, width / 2 - col({ lng }) * cell))
    const run = animate(x, to, { duration: still ? 0 : 1, ease })
    return () => run.stop()
  }, [lng, width, layer, cell, x, still])

  useEffect(() => {
    target.current = { lat, lng }
    wake.current("ripple")
  }, [lat, lng])

  const phase = useMemo(() => dots.map(([c], i) => (c / COLS) * 0.55 + ((i * 7919) % 100) / 500), [])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext("2d")
    if (!el || !ctx || !layer) return
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const h = cell * ROWS
    el.width = layer * dpr
    el.height = h * dpr
    ctx.scale(dpr, dpr)

    let base = ""
    let brand = ""
    const paint = () => {
      const s = getComputedStyle(document.documentElement)
      base = s.getPropertyValue("--dot")
      brand = s.getPropertyValue("--brand")
    }
    paint()

    let raf = 0
    let until = 0
    let ripple = -1e9
    const start = seen ? performance.now() : Infinity
    const mouse = { x: -1e4, y: -1e4 }

    const frame = (now: number) => {
      raf = 0
      ctx.clearRect(0, 0, layer, h)
      const px = col(target.current) * cell
      const py = row(target.current) * cell
      const wave = ((now - ripple) / 1500) * cell * 46
      for (let i = 0; i < dots.length; i++) {
        const k = still ? 1 : smooth(Math.max(0, Math.min(1, (now - start) / 1000 / 1.3 - phase[i])))
        const hx = (dots[i][0] + 1) * cell
        const hy = (dots[i][1] + 1) * cell
        const gx = ((Math.floor(i / gridRows) + 0.5) / gridCols) * layer
        const gy = (((i % gridRows) + 0.5) / gridRows) * h
        let dx = gx + (hx - gx) * k
        let dy = gy + (hy - gy) * k
        let r = cell * 0.31

        const mx = dx - mouse.x
        const my = dy - mouse.y
        const md = Math.hypot(mx, my)
        if (md < 64 && md > 0) {
          const f = (1 - md / 64) ** 2
          dx += (mx / md) * f * 12
          dy += (my / md) * f * 12
          r *= 1 + f * 0.7
        }

        const d = Math.hypot(hx - px, hy - py)
        const halo = Math.max(0, 1 - d / (cell * 8)) * k
        const ring = wave > 0 ? Math.max(0, 1 - Math.abs(d - wave) / (cell * 5)) * Math.max(0, 1 - wave / (cell * 44)) * k : 0
        const glow = Math.min(1, Math.max(halo, ring))

        ctx.globalAlpha = 1
        ctx.fillStyle = base
        ctx.beginPath()
        ctx.arc(dx, dy, r, 0, 6.284)
        ctx.fill()
        if (glow > 0.02) {
          ctx.globalAlpha = glow
          ctx.fillStyle = brand
          ctx.beginPath()
          ctx.arc(dx, dy, r * (1 + ring * 0.5), 0, 6.284)
          ctx.fill()
        }
      }
      if (now < until) raf = requestAnimationFrame(frame)
    }

    const run = (ms: number) => {
      until = Math.max(until, performance.now() + ms)
      if (!raf) raf = requestAnimationFrame(frame)
    }
    wake.current = (reason) => {
      if (reason === "ripple" && !still) ripple = performance.now()
      run(still ? 50 : 1600)
    }
    run(seen ? 2900 : 50)

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still) return
      const b = el.getBoundingClientRect()
      mouse.x = ((e.clientX - b.left) / b.width) * layer
      mouse.y = ((e.clientY - b.top) / b.height) * h
      run(80)
    }
    const leave = () => {
      mouse.x = mouse.y = -1e4
      run(80)
    }
    const host = box.current!
    host.addEventListener("pointermove", move)
    host.addEventListener("pointerleave", leave)
    const theme = new MutationObserver(() => { paint(); run(50) })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerleave", leave)
      theme.disconnect()
      wake.current = () => {}
    }
  }, [layer, cell, seen, still, phase])

  return (
    <div ref={box} dir="ltr" className="relative w-full overflow-hidden" style={{ height: cell * ROWS || undefined }}>
      <motion.div className="absolute top-0 left-0" style={{ x, width: layer, height: cell * ROWS }}>
        <canvas ref={canvas} aria-hidden className="size-full" />
        {pins.map((p, i) => {
          const on = p.id === selected.id
          const visible = !shown || shown.has(p.id)
          return (
            <motion.button
              key={p.id}
              type="button"
              aria-label={p.label}
              aria-pressed={on}
              tabIndex={visible ? 0 : -1}
              onClick={() => onSelect(p.id)}
              className={cn("group absolute grid size-7 place-items-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring", on && "z-10", !visible && "pointer-events-none")}
              style={{ left: col(p) * cell - 14, top: row(p) * cell - 14 }}
              initial={{ scale: 0 }}
              animate={{ scale: seen ? (visible ? 1 : 0.35) : 0, opacity: visible ? 1 : 0.35 }}
              transition={{ type: "spring", stiffness: 320, damping: 20, delay: seen && visible && !on ? 0 : i * 0.02 }}
            >
              {on && <span className="absolute inset-1.5 animate-[ping-soft_1.8s_ease-out_infinite] rounded-full" style={{ background: p.color }} />}
              <span
                className={cn("relative rounded-full ring-2 ring-background transition-[width,height] duration-300", on ? "size-4" : "size-2.5 group-hover:size-3.5")}
                style={{ background: p.color }}
              />
            </motion.button>
          )
        })}
      </motion.div>
    </div>
  )
}
