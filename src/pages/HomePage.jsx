import Hero from '../components/Hero'
import FeaturesStrip from '../components/FeaturesStrip'
import Catalog from '../components/Catalog'
import CategoryCards from '../components/CategoryCards'
import About from '../components/About'
import Partners from '../components/Partners'
import ContactSection from '../components/ContactSection'
import { categoryPages } from '../data/categories'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesStrip />
      <Catalog />
      <CategoryCards
        id="categories"
        slugs={categoryPages.map((c) => c.slug)}
        label="Разделы"
        title="Категории стройматериалов"
        intro="Подробнее о каждой категории: ассортимент, советы по выбору и ответы на частые вопросы."
        background="#EDE8E0"
      />
      <About />
      <Partners />
      <ContactSection />
    </>
  )
}
