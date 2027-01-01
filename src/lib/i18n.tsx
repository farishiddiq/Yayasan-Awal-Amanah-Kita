import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { copy, type Copy, type Lang } from "@/data/copy"

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: Copy
  num: (n: number, digits?: number) => string
  aed: (n: number) => string
}

const Ctx = createContext<I18n | null>(null)
const locale: Record<Lang, string> = { id: "id-ID", en: "en-US", ar: "ar-AE-u-nu-latn" }

const initial = (): Lang => {
  try {
    const saved = localStorage.getItem("lang")
    if (saved === "id" || saved === "en" || saved === "ar") return saved
  } catch {
    /* storage can be blocked; Indonesian is the default */
  }
  return "id"
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    try {
      localStorage.setItem("lang", lang)
    } catch {
      /* not essential */
    }
  }, [lang])

  const value = useMemo<I18n>(() => {
    const num = (n: number, digits = 0) => new Intl.NumberFormat(locale[lang], { maximumFractionDigits: digits }).format(n)
    return { lang, setLang, t: copy[lang], num, aed: (n) => `AED ${num(n)}` }
  }, [lang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useI18n = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error("useI18n needs I18nProvider")
  return v
}
