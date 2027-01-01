import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { AmountPicker, type AmountPickerProps } from "@/components/kit/amount-picker"
import { Button } from "@/components/ui/button"

interface PledgePanelProps extends AmountPickerProps {
  cta: string
  onSubmit: () => void
  /* One sentence on what this exact amount does. It is read out when it changes. */
  impact: ReactNode
}

export function PledgePanel({ cta, onSubmit, impact, ...picker }: PledgePanelProps) {
  return (
    <form className="w-full rounded-2xl border bg-muted p-1" onSubmit={(e) => { e.preventDefault(); onSubmit() }}>
      <div className="grid gap-2.5 rounded-xl border bg-background p-3 md:p-4">
        <AmountPicker {...picker} />
        <Button type="submit" size="lg" className="group h-11 active:scale-[0.98]" disabled={!picker.value}>
          {cta}
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </Button>
      </div>
      <p aria-live="polite" className="px-4 py-2.5 text-sm">{impact}</p>
    </form>
  )
}
