import { MapPin } from "lucide-react"
import { FundingBar } from "@/components/kit/funding-bar"
import { StatusBadge, type FundingStatus } from "@/components/kit/status-badge"

interface FundingLineProps {
  raised: number
  target: number
  status: FundingStatus
  currency?: string
  fundedLabel: string
  progressLabel: string
  format?: (n: number) => string
}

const plain = (n: number) => n.toLocaleString("id-ID")

/* Raised and needed always sit side by side, so the gap is never hidden. */
export function FundingLine({ raised, target, status, currency = "AED", fundedLabel, progressLabel, format = plain }: FundingLineProps) {
  return (
    <span className="grid gap-2.5 text-sm">
      <span className="flex justify-between gap-3 tabular-nums">
        <span><strong className="font-semibold">{currency} {format(raised)}</strong> <span className="text-muted-foreground">/ {format(target)}</span></span>
        <span className="font-medium">{raised >= target ? fundedLabel : `${format(Math.round((raised / target) * 100))}%`}</span>
      </span>
      <FundingBar raised={raised} target={target} status={status} label={progressLabel} />
    </span>
  )
}

interface ProjectCardProps extends FundingLineProps {
  title: string
  place: string
  image: string
  statusLabel: string
  onOpen: () => void
}

export function ProjectCard({ title, place, image, statusLabel, onOpen, ...funding }: ProjectCardProps) {
  return (
    <button type="button" onClick={onOpen} className="group flex h-full w-full flex-col rounded-2xl border bg-card p-1 text-start outline-none transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-foreground/30 focus-visible:ring-[3px] focus-visible:ring-ring/50">
      <span className="relative block aspect-16/10 w-full overflow-hidden rounded-xl">
        <img src={image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        <span className="absolute start-3 top-3"><StatusBadge status={funding.status}>{statusLabel}</StatusBadge></span>
      </span>
      <span className="flex w-full flex-1 flex-col p-4">
        <span className="text-lg leading-snug font-semibold tracking-tight">{title}</span>
        <span className="mt-1 mb-5 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5" />{place}</span>
        <span className="mt-auto block"><FundingLine {...funding} /></span>
      </span>
    </button>
  )
}
