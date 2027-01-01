import { useState } from "react"
import { motion } from "motion/react"
import { cn } from "cn"

interface FundLedgerProps {
  items: { label: string; amount: number }[]
  currency?: string
  totalLabel: string
  format?: (n: number) => string
}

const shades = ["bg-foreground", "bg-foreground/65", "bg-foreground/40", "bg-foreground/20"]

/* Where the money goes. The total is added up from the rows, so the two can never disagree. */
export function FundLedger({ items, currency = "AED", totalLabel, format = (n) => n.toLocaleString("id-ID") }: FundLedgerProps) {
  const [on, setOn] = useState<number | null>(null)
  const total = items.reduce((n, i) => n + i.amount, 0)
  return (
    <div className="w-full">
      <div aria-hidden className="flex h-9 gap-0.5 overflow-hidden rounded-md">
        {items.map((item, i) => (
          <motion.span key={item.label} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(null)} className={cn("h-full transition-colors duration-200", on === i ? "bg-brand" : shades[i % shades.length])} initial={{ width: 0 }} whileInView={{ width: `${total ? (item.amount / total) * 100 : 0}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }} />
        ))}
      </div>
      <dl className="mt-2 text-[15px]">
        {items.map((item, i) => (
          <div key={item.label} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(null)} className="flex items-center gap-3 border-b py-2.5">
            <span aria-hidden className={cn("size-2.5 shrink-0 rounded-[3px] transition-colors duration-200", on === i ? "bg-brand" : shades[i % shades.length])} />
            <dt className="min-w-0 flex-1">{item.label}</dt>
            <dd className="flex gap-3 tabular-nums"><span className="text-muted-foreground">{format(Math.round((item.amount / total) * 100))}%</span><span className="min-w-24 text-end">{currency} {format(item.amount)}</span></dd>
          </div>
        ))}
        <div className="flex justify-between gap-3 pt-3 font-semibold"><dt>{totalLabel}</dt><dd className="tabular-nums">{currency} {format(total)}</dd></div>
      </dl>
    </div>
  )
}
