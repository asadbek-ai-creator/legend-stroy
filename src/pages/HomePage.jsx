import Hero from '../components/Hero'
import FeaturesStrip from '../components/FeaturesStrip'
import Catalog from '../components/Catalog'
import CategoryCards from '../components/CategoryCards'
import About from '../components/About'
import Partners from '../components/Partners'
import ContactSection from '../components/ContactSection'
import { useSite } from '../i18n/context'

export default function HomePage() {
  const { ui, pages } = useSite()
  return (
    <>
      <Hero />
      <FeaturesStrip />
      <Catalog />
      <CategoryCards
        id="categories"
        ids={pages.map((c) => c.id)}
        label={ui.home.catsLabel}
        title={ui.home.catsTitle}
        intro={ui.home.catsIntro}
        background="#EDE8E0"
      />
      <About />
      <Partners />
      <ContactSection />
    </>
  )
}
