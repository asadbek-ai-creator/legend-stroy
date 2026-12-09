import { useSite } from '../i18n/context'

export default function Breadcrumbs({ items }) {
  const { ui } = useSite()
  return (
    <nav aria-label={ui.breadcrumbs.aria} className="breadcrumbs">
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.path}>
              {last ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <>
                  <a href={item.path}>{item.name}</a>
                  <span className="breadcrumbs-sep" aria-hidden="true">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
