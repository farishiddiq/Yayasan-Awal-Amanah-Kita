import { MotionConfig } from "motion/react"
import { Bridge } from "@/components/bridge"
import { DonateProvider } from "@/components/donate"
import { Faq, FinalCta, Footer, Trust } from "@/components/closing"
import { Hero } from "@/components/hero"
import { Nav } from "@/components/nav"
import { Programs } from "@/components/programs"
import { Projects } from "@/components/projects"
import { Statement } from "@/components/statement"
import { I18nProvider } from "@/lib/i18n"

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <DonateProvider>
          <Nav />
          <main>
            <Hero />
            <Statement />
            <Bridge />
            <Programs />
            <Projects />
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
