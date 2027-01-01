/* Two hands as one bowl (amanah) holding a first light (awal). */
export function Logo({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <circle cx="16" cy="10.5" r="3.6" fill="oklch(0.7 0.16 252)" />
      <path d="M7 15.5a9 9 0 0 0 18 0" fill="none" strokeWidth="3.4" strokeLinecap="round" className="stroke-primary-foreground" />
    </svg>
  )
}
