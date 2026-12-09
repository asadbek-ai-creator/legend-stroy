import { createContext, useContext } from 'react'
import { getSite } from './index'

export const SiteContext = createContext(null)
// Локализованные данные текущей страницы: { locale, ui, pages, products, business, route, ... }
export const useSite = () => useContext(SiteContext) || getSite('ru')
