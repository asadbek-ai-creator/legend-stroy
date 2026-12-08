# Обзор проекта (Project Discovery)

## Бизнес
Legend Stroy — магазин строительных материалов в Нукусе (Каракалпакстан, Узбекистан). Данные из `src/data/business.js` (единый источник): с 2016 г., склад 10 000 м², доставка по Нукусу в день заказа, бренды Knauf, Eleron, UNI, Alina Paint, Bianco, Sobsan, адрес ул. 60-летия Каракалпакстана, 17/1, режим Пн–Вс 09:00–18:00, тел. +998 91 303-47-77, email linad-nukus@mail.ru.
Аудитория: частные клиенты (ремонт), бригады, строительные компании (опт, по словам сайта). Цен на сайте нет — это осознанное решение владельца (цены даёт менеджер).

## Стек и архитектура
- React 19 + Vite 8, Tailwind 3 (+ inline-стили), без роутера и без бэкенда.
- Собственный SSG: `vite build` → SSR-бандл (`src/entry-server.jsx`) → `scripts/prerender.js` пишет готовый HTML на каждый маршрут из `src/routes.js`, а также `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`. Клиент гидратирует готовый HTML.
- Домен — `VITE_SITE_URL` в `.env` (`https://legendstroy.uz`), нигде не хардкодится.
- Деплой: Vercel (`vercel.json`: cleanUrls, без trailing slash, кэш `/assets`, security-заголовки) и Railway (`vite preview`, 404 через плагин в `vite.config.js`).
- SEO-слой: `src/seo/head.js` (title/description/canonical/OG/Twitter/robots/JSON-LD), контент категорий — `src/data/categories.js`.

## Структура сайта
Язык один — русский (`lang="ru"`). 7 индексируемых URL + 404 (noindex): `/`, `/stroymaterialy-nukus` (хаб), `/knauf-nukus`, `/gipsokarton-nukus`, `/kraska-nukus`, `/gidroizolyatsiya-nukus`, `/shtukaturka-nukus`. Блога, цен, карточек товара, сравнений, case studies нет.

## Что уже было сделано до этой работы
Пререндер, уникальные title/description, canonical, OG, JSON-LD (HomeAndConstructionBusiness, WebSite, CollectionPage, BreadcrumbList, FAQPage), хлебные крошки, alt и размеры у изображений, `fetchPriority` у LCP-картинки, 404 с реальным кодом 404.

## Выявленные проблемы и ограничения
См. `FULL_WEBSITE_AUDIT.md`. Главное: форма заявки не отправляет данные; раздел «Партнёры» содержит неподтверждённые отзывы; фото — внешние Unsplash; нет аналитики и верификации вебмастеров; нет узбекской/каракалпакской версии.
