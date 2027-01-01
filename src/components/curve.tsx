import { cn } from "cn"

/* The sag of a bridge cable, used as the edge between two parts of the page.
   `bottom` cuts the block above it, `top` hangs the previous ground into this one. */
export function Curve({ edge, className }: { edge: "top" | "bottom"; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={cn("pointer-events-none absolute inset-x-0 h-[clamp(28px,5.4vw,96px)] w-full", edge === "top" ? "-top-px" : "-bottom-px", className)}>
      <path fill="currentColor" d={edge === "top" ? "M0 0H1440Q720 160 0 0Z" : "M0 0Q720 160 1440 0V80H0Z"} />
    </svg>
  )
}
