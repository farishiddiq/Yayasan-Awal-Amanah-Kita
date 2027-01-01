import { motion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import type { Status } from "@/data/projects"
import { useI18n } from "@/lib/i18n"
import { ease } from "@/lib/motion"

export const statusColor: Record<Status, string> = { running: "var(--brand)", planned: "var(--planned)", done: "var(--done)" }

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useI18n()
  return (
    <Badge variant="outline" className="gap-1.5 bg-background text-foreground">
      <span className="size-1.5 rounded-full" style={{ background: statusColor[status] }} />
      {t.status[status]}
    </Badge>
  )
}

export function Bar({ value, status, extra = 0 }: { value: number; status: Status; extra?: number }) {
  return (
    <div className="flex h-1.5 overflow-hidden rounded-full bg-foreground/10" role="progressbar" aria-valuenow={Math.round(value + extra)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className="h-full"
        style={{ background: statusColor[status] }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
      />
      {extra > 0 && <motion.div className="h-full bg-foreground" initial={{ width: 0 }} animate={{ width: `${extra}%` }} transition={{ duration: 0.5, ease }} />}
    </div>
  )
}
