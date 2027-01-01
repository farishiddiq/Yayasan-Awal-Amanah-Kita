import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "/Yayasan-Awal-Amanah-Kita/",
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: { main: path.resolve(import.meta.dirname, "index.html"), docs: path.resolve(import.meta.dirname, "design-system/index.html") },
    },
  },
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
})
