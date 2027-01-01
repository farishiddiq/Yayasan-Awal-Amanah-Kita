import type { ReactNode } from "react"
import { statusColor, type FundingStatus } from "@/components/kit/status-badge"

/* For saying plainly what is not ready, not final or not real. */
export function Notice({ title, tone = "running", children }: { title: string; tone?: FundingStatus; children: ReactNode }) {
  return (
    <div role="note" className="flex w-full gap-3 rounded-xl border bg-background p-4 text-[15px] leading-snug">
      <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full" style={{ background: statusColor[tone] }} />
      <div>
        <p className="font-semibold">{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  )
}
