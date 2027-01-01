import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle({ label }: { label: string }) {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const flip = () => {
      const dark = root.classList.toggle("dark")
      try {
        localStorage.setItem("theme", dark ? "dark" : "light")
      } catch {
        /* not essential */
      }
    }
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip()
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document
      .startViewTransition(flip)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {})
  }
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={label}>
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  )
}
