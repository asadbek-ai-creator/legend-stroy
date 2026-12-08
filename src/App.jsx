import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import NotFoundPage from './pages/NotFoundPage'
import { resolveRoute } from './routes'

function App({ path }) {
  const route = resolveRoute(path)

  // Title приходит из пререндера; в dev-режиме выставляем его здесь.
  useEffect(() => {
    document.title = route.meta.title
  }, [route])

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        {route.type === 'home' && <HomePage />}
        {route.type === 'category' && <CategoryPage slug={route.slug} />}
        {route.type === 'notFound' && <NotFoundPage />}
      </main>
      <Footer />
    </>
  )
}

export default App
