/* Writes the shadcn registry to public/r so any project can run `npx shadcn add <url>`. */
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const base = "https://farishiddiq.github.io/Yayasan-Awal-Amanah-Kita/r"
const css = fs.readFileSync(path.join(root, "src/index.css"), "utf8")

/* Tokens are read from the stylesheet the site itself uses, so they cannot drift apart. */
const vars = (selector) => {
  const block = css.match(new RegExp(`\\n${selector} \\{([^}]*)\\}`))[1]
  const all = Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
  return Object.fromEntries(["brand", "running", "done", "planned", "dot"].map((k) => [k, all[k]]))
}

const theme = { name: "philanthropy-theme", type: "registry:theme", title: "Philanthropy theme", description: "Status and brand colours for donation interfaces.", dependencies: [], cssVars: { theme: { "color-brand": "var(--brand)", "color-running": "var(--running)", "color-done": "var(--done)", "color-planned": "var(--planned)" }, light: vars(":root"), dark: vars("\\.dark") } }

const item = (name, title, description, { uses = [], ui = [], deps = [], extra = [], css: more } = {}) => ({
  name, title, description,
  type: "registry:component",
  dependencies: deps,
  registryDependencies: [...ui, ...["philanthropy-theme", ...uses].map((u) => `${base}/${u}.json`)],
  files: [name, ...extra].map((f) => {
    const file = ["tsx", "ts"].map((e) => `src/components/kit/${f}.${e}`).find((p) => fs.existsSync(path.join(root, p)))
    return { path: file, type: "registry:component", target: file.replace("src/", ""), content: fs.readFileSync(path.join(root, file), "utf8") }
  }),
  ...(more && { css: more }),
})

const items = [
  theme,
  item("status-badge", "Status badge", "Where a project stands: planned, running or done."),
  item("funding-bar", "Funding bar", "Raised, pledged and needed in one line.", { uses: ["status-badge"], deps: ["motion"] }),
  item("plank-progress", "Plank progress", "A funding goal as a bridge deck, one plank per fixed amount.", { deps: ["cn"] }),
  item("amount-picker", "Amount picker", "Preset amounts and a free amount, capped at what is still needed.", { deps: ["cn"] }),
  item("pledge-panel", "Pledge panel", "Amount, effect and action together.", { uses: ["amount-picker"], ui: ["button"], deps: ["lucide-react", "class-variance-authority"] }),
  item("project-card", "Project card", "Photo, place, status and the funding gap.", { uses: ["status-badge", "funding-bar"], deps: ["lucide-react"] }),
  item("impact-stat", "Impact stat", "A counted number that always names its source.", { deps: ["motion"] }),
  item("fund-ledger", "Fund ledger", "How the money is split, with a total added up from the rows.", { deps: ["motion", "cn"] }),
  item("notice", "Notice", "Says plainly what is not ready, final or real.", { uses: ["status-badge"] }),
  item("dot-map", "Dot map", "Indonesia in dots, with project pins.", { deps: ["motion", "cn"], extra: ["indonesia-dots"], css: { "@keyframes ping-soft": { "0%": { transform: "scale(0.6)", opacity: "0.6" }, "80%, 100%": { transform: "scale(2.6)", opacity: "0" } } } }),
]

const out = path.join(root, "public/r")
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
for (const i of items) fs.writeFileSync(path.join(out, `${i.name}.json`), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry-item.json", ...i }, null, 2))
const index = items.map((i) => ({ ...i, files: i.files?.map(({ content, ...f }) => f) }))
fs.writeFileSync(path.join(out, "registry.json"), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "philanthropy", homepage: base.replace(/r$/, "design-system/"), items: index }, null, 2))
console.log(`registry: ${items.length} items`)
