import type { ReactNode } from "react"

export type FundingStatus = "planned" | "running" | "done"
export const statusColor: Record<FundingStatus, string> = { planned: "var(--planned)", running: "var(--running)", done: "var(--done)" }

/* The dot carries the colour, the word carries the meaning: never one without the other. */
export function StatusBadge({ status, children }: { status: FundingStatus; children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-xs font-medium whitespace-nowrap text-foreground">
      <span aria-hidden className="size-1.5 rounded-full" style={{ background: statusColor[status] }} />
      {children}
    </span>
  )
}
