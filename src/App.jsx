import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturesStrip from './components/FeaturesStrip'
import Catalog from './components/Catalog'
import About from './components/About'
import Partners from './components/Partners'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <FeaturesStrip />
        <Catalog />
        <About />
        <Partners />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
