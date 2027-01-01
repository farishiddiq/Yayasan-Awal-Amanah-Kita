import { cn } from "cn"

export interface AmountPickerProps {
  id: string
  value: number
  onChange: (amount: number) => void
  presets: number[]
  /* What the project still needs. Nobody can pledge more than that. */
  max: number
  currency?: string
  inputLabel: string
  format?: (n: number) => string
  inputClassName?: string
}

export function AmountPicker({ id, value, onChange, presets, max, currency = "AED", inputLabel, format = (n) => n.toLocaleString("id-ID"), inputClassName }: AmountPickerProps) {
  return (
    <div className="grid gap-2">
      <div className="grid grid-cols-4 gap-2">
        {presets.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            onClick={() => onChange(Math.min(max, n))}
            className={cn(
              "h-11 rounded-full border text-sm font-semibold tabular-nums transition-[background,color,border-color,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95",
              value === n ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-accent"
            )}
          >
            {format(n)}
          </button>
        ))}
      </div>
      <div className={cn("flex h-11 items-center rounded-full border bg-background ps-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50", inputClassName)}>
        <span aria-hidden className="text-sm text-muted-foreground">{currency}</span>
        <label htmlFor={id} className="sr-only">{inputLabel}</label>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          placeholder={inputLabel}
          value={value ? format(value) : ""}
          onChange={(e) => onChange(Math.min(max, Number(e.target.value.replace(/\D/g, "").slice(0, 9))))}
          className="h-full w-full min-w-0 bg-transparent px-2 text-base tabular-nums outline-none placeholder:text-muted-foreground md:text-sm"
        />
      </div>
    </div>
  )
}
