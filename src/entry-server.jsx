import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { routes, notFoundRoute } from './routes'
import { buildHead } from './seo/head'

export { routes, notFoundRoute }
export { BUSINESS } from './data/business'
export { categoryBySlug } from './data/categories'

export function render(route) {
  return {
    html: renderToString(
      <StrictMode>
        <App path={route.path} />
      </StrictMode>,
    ),
    head: buildHead(route),
  }
}
