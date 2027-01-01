import { cn } from "cn"

interface PlankProgressProps {
  total: number
  filled: number
  /* Planks the current pledge would add. Fractions show as a part of one plank. */
  pledged?: number
  label: string
  className?: string
}

/* A funding goal as a bridge deck: one plank is one fixed amount of money. */
export function PlankProgress({ total, filled, pledged = 0, label, className }: PlankProgressProps) {
  return (
    <div role="img" aria-label={label} dir="ltr" className={cn("flex h-16 w-full items-start gap-px sm:gap-0.5", className)}>
      {Array.from({ length: total }, (_, i) => {
        const laid = i < filled
        const share = laid ? 1 : Math.max(0, Math.min(1, filled + pledged - i))
        const sag = 1 - ((i + 0.5 - total / 2) / (total / 2)) ** 2
        return (
          <span key={i} className="relative h-[44%] min-w-0 flex-1 rounded-[2px] bg-foreground/10" style={{ translate: `0 ${(sag * 107).toFixed(1)}%` }}>
            <span
              className={cn("absolute inset-0 origin-left rounded-[2px] transition-[translate,scale,opacity] duration-500 ease-[cubic-bezier(0.22,1.3,0.36,1)]", laid ? "bg-foreground" : "bg-brand", share === 0 && "-translate-y-8 opacity-0")}
              style={{ scale: `${share || 1} 1`, transitionDelay: laid ? undefined : `${Math.min(600, (i - filled) * 25)}ms` }}
            />
          </span>
        )
      })}
    </div>
  )
}
