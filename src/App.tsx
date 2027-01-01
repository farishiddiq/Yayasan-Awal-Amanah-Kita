import { MotionConfig } from "motion/react"
import { Bridge } from "@/components/bridge"
import { Faq, FinalCta, Footer, Trust, Verse } from "@/components/closing"
import { DonateProvider } from "@/components/donate"
import { Explorer } from "@/components/explorer"
import { Hero } from "@/components/hero"
import { Nav } from "@/components/nav"
import { Needs } from "@/components/needs"
import { Projects } from "@/components/projects"
import { I18nProvider } from "@/lib/i18n"

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <DonateProvider>
          <Nav />
          <main>
            <Hero />
            <Needs />
            <Bridge />
            <Projects />
            <Explorer />
            <Verse />
            <Trust />
            <Faq />
            <FinalCta />
          </main>
          <Footer />
        </DonateProvider>
      </I18nProvider>
    </MotionConfig>
  )
}
