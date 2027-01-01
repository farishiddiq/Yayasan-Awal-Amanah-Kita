import type { Lang } from "@/data/copy"
import raw from "./projects.json"

export type Status = "running" | "planned" | "done"
export type Program = "infrastructure" | "welfare" | "green"
type Text = Record<Lang, string>

export interface Project {
  id: string
  title: Text
  loc: Text
  desc: Text
  raised: number
  target: number
  status: Status
  program: Program
  img: string
  lat: number
  lng: number
}

export const projects = raw as Project[]
export const openProjects = projects.filter((p) => p.raised < p.target)
export const progress = (p: Project) => Math.round((p.raised / p.target) * 100)
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`

const sum = (list: Project[], key: "raised" | "target") => list.reduce((n, p) => n + p[key], 0)

/* Every total on the page is counted from the project list, so the page cannot contradict itself. */
export const totals = {
  projects: projects.length,
  done: projects.filter((p) => p.status === "done").length,
  provinces: new Set(projects.map((p) => p.loc.id)).size,
  raised: sum(projects, "raised"),
}
export const byProgram = (program: Program) => {
  const list = projects.filter((p) => p.program === program)
  return { count: list.length, raised: sum(list, "raised") }
}
export const thumb = (name: string) => img(`kecil/${name}`)

/* Nearest to its goal first, because that is where a gift changes the most. Finished work follows. */
export const byNeed = [...projects].sort((a, b) => Number(a.raised >= a.target) - Number(b.raised >= b.target) || b.raised / b.target - a.raised / a.target)
