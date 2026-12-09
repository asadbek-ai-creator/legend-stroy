import { useEffect, useMemo } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import NotFoundPage from './pages/NotFoundPage'
import { resolveRoute } from './routes'
import { getSite } from './i18n/index'
import { SiteContext } from './i18n/context'

function App({ path }) {
  const route = resolveRoute(path)
  const value = useMemo(() => ({ ...getSite(route.locale), route }), [route])

  // Title и lang приходят из пререндера; в dev-режиме выставляем их здесь.
  useEffect(() => {
    document.title = route.meta.title
    document.documentElement.lang = value.locale.lang
  }, [route, value])

  return (
    <SiteContext.Provider value={value}>
      <header>
        <Navbar />
      </header>
      <main>
        {route.type === 'home' && <HomePage />}
        {route.type === 'category' && <CategoryPage id={route.id} />}
        {route.type === 'notFound' && <NotFoundPage />}
      </main>
      <Footer />
    </SiteContext.Provider>
  )
}

export default App
