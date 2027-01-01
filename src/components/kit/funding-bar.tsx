import { motion } from "motion/react"
import { statusColor, type FundingStatus } from "@/components/kit/status-badge"

interface FundingBarProps {
  raised: number
  target: number
  /* Money someone is about to give. Drawn apart from what is already there. */
  pledged?: number
  status?: FundingStatus
  label: string
}

const ease = [0.16, 1, 0.3, 1] as const

export function FundingBar({ raised, target, pledged = 0, status = "running", label }: FundingBarProps) {
  const pct = (n: number) => (target > 0 ? Math.max(0, Math.min(100, (n / target) * 100)) : 0)
  const now = pct(raised)
  const extra = Math.min(100 - now, pct(pledged))
  return (
    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-foreground/10" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(now + extra)}>
      <motion.div className="h-full shrink-0" style={{ background: statusColor[status] }} initial={{ width: 0 }} whileInView={{ width: `${now}%` }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.15 }} />
      <motion.div className="h-full shrink-0 bg-foreground" initial={false} animate={{ width: `${extra}%` }} transition={{ duration: 0.5, ease }} />
    </div>
  )
}
