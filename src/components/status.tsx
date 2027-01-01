import { StatusBadge as Badge } from "@/components/kit/status-badge"
import type { Status } from "@/data/projects"
import { useI18n } from "@/lib/i18n"

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useI18n()
  return <Badge status={status}>{t.status[status]}</Badge>
}
