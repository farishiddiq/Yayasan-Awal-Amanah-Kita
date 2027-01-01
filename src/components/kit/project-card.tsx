import { MapPin } from "lucide-react"
import { FundingBar } from "@/components/kit/funding-bar"
import { StatusBadge, type FundingStatus } from "@/components/kit/status-badge"

interface FundingLineProps {
  raised: number
  target: number
  status: FundingStatus
  currency?: string
  fundedLabel: string
  /* Says what is still missing, for example "Kurang AED 105.000". */
  gapLabel: string
  progressLabel: string
  format?: (n: number) => string
}

const plain = (n: number) => n.toLocaleString("id-ID")

/* Raised and needed always sit side by side, so the gap is never hidden. */
export function FundingLine({ raised, target, status, currency = "AED", fundedLabel, gapLabel, progressLabel, format = plain }: FundingLineProps) {
  return (
    <span className="grid gap-2.5">
      <span className="text-xl font-bold tracking-tight tabular-nums">{raised >= target ? fundedLabel : gapLabel}</span>
      <FundingBar raised={raised} target={target} status={status} label={progressLabel} />
      <span className="flex justify-between gap-3 text-sm text-muted-foreground tabular-nums">
        <span>{currency} {format(raised)} / {format(target)}</span>
        <span>{format(Math.round((raised / target) * 100))}%</span>
      </span>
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
    <button type="button" onClick={onOpen} className="group flex h-full w-full flex-col rounded-3xl text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
      <span className="relative block min-h-60 w-full flex-1 overflow-hidden rounded-3xl bg-muted">
        <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
        <span className="absolute start-4 top-4"><StatusBadge status={funding.status}>{statusLabel}</StatusBadge></span>
      </span>
      <span className="block w-full pt-5">
        <span className="block text-[15px] text-muted-foreground"><MapPin className="me-1 inline size-4 align-[-0.15em]" />{place}</span>
        <span className="mt-1 mb-4 block text-xl leading-snug font-bold tracking-tight">{title}</span>
        <FundingLine {...funding} />
      </span>
    </button>
  )
}
