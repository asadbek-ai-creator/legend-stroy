// Языковые версии сайта. Русская — основная (без префикса), остальные — с префиксом.
// lang/hreflang: BCP 47. Для каракалпакского ISO 639-1 кода нет, используется ISO 639-3 «kaa».
// translit: кириллические версии генерируются из латинских транслитерацией (src/i18n/translit.js).
export const LOCALES = [
  { code: 'ru', prefix: '', lang: 'ru', ogLocale: 'ru_RU', label: 'Рус', name: 'Русский', base: 'ru' },
  { code: 'uz', prefix: '/uz', lang: 'uz', ogLocale: 'uz_UZ', label: "O'zb", name: "O'zbekcha", base: 'uz' },
  { code: 'uz-cyrl', prefix: '/uz-cyrl', lang: 'uz-Cyrl', ogLocale: 'uz_UZ', label: 'Ўзб', name: 'Ўзбекча', base: 'uz', translit: 'uz' },
  { code: 'kaa', prefix: '/kaa', lang: 'kaa', ogLocale: 'kaa_UZ', label: 'Qar', name: 'Qaraqalpaqsha', base: 'kaa' },
  { code: 'kaa-cyrl', prefix: '/kaa-cyrl', lang: 'kaa-Cyrl', ogLocale: 'kaa_UZ', label: 'Қар', name: 'Қарақалпақша', base: 'kaa', translit: 'kaa' },
]

export const DEFAULT_LOCALE = LOCALES[0]
export const localeByCode = Object.fromEntries(LOCALES.map((l) => [l.code, l]))
