// Транслитерация латиница → кириллица для узбекского и каракалпакского.
// Бренды, e-mail и URL не трогаем; для некоторых названий задано готовое написание.
const KEEP = ['Legend Stroy', 'Knauf Insulation', 'Knauf', 'Eleron', 'UNI', 'Alina Paint', 'Bianco', 'Sobsan', 'ECOSE®', 'Ottocento']
const OVERRIDES = {
  Rotband: 'Ротбанд',
  Multigrund: 'Мультигрунд',
  Tiefengrund: 'Тифенгрунд',
  'Flächendicht': 'Флэхендихт',
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const PROTECT = new RegExp(
  `(\\S+@\\S+|https?://\\S+|${[...KEEP, ...Object.keys(OVERRIDES)].sort((a, b) => b.length - a.length).map(escapeRe).join('|')})`,
  'g',
)

const APOS = "['’ʻʼ`‘]"

const UZ_RULES = [
  [new RegExp(`O${APOS}`, 'g'), 'Ў'], [new RegExp(`o${APOS}`, 'g'), 'ў'],
  [new RegExp(`G${APOS}`, 'g'), 'Ғ'], [new RegExp(`g${APOS}`, 'g'), 'ғ'],
  [/S[Hh]/g, 'Ш'], [/sh/g, 'ш'], [/C[Hh]/g, 'Ч'], [/ch/g, 'ч'],
  [/Y[Oo]/g, 'Ё'], [/yo/g, 'ё'], [/Y[Uu]/g, 'Ю'], [/yu/g, 'ю'], [/Y[Aa]/g, 'Я'], [/ya/g, 'я'],
  [/Y[Ee]/g, 'Е'], [/ye/g, 'е'], [/T[Ss]/g, 'Ц'], [/ts/g, 'ц'],
  // «e» в начале слова — «э», иначе «е»
  [/(^|[^A-Za-zА-Яа-яЎўҚқҒғҲҳЁё'’ʻʼ])E/g, '$1Э'], [/(^|[^A-Za-zА-Яа-яЎўҚқҒғҲҳЁё'’ʻʼ])e/g, '$1э'],
]
const UZ_MAP = {
  a: 'а', b: 'б', c: 'ц', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н',
  o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'х', y: 'й', z: 'з',
}

const KAA_RULES = [
  [/S[Hh]/g, 'Ш'], [/sh/g, 'ш'], [/C[Hh]/g, 'Ч'], [/ch/g, 'ч'],
  [/Y[Aa]/g, 'Я'], [/ya/g, 'я'], [/Y[Uu]/g, 'Ю'], [/yu/g, 'ю'], [/Y[Oo]/g, 'Ё'], [/yo/g, 'ё'],
]
const KAA_MAP = {
  a: 'а', á: 'ә', b: 'б', c: 'ц', d: 'д', e: 'е', f: 'ф', g: 'г', ǵ: 'ғ', h: 'ҳ', x: 'х', ı: 'ы', í: 'ы', i: 'и',
  j: 'ж', k: 'к', q: 'қ', l: 'л', m: 'м', n: 'н', ń: 'ң', o: 'о', ó: 'ө', p: 'п', r: 'р', s: 'с', t: 'т',
  u: 'у', ú: 'ү', v: 'в', w: 'ў', y: 'й', z: 'з',
}

function convert(text, rules, map) {
  let s = text
  for (const [re, rep] of rules) s = s.replace(re, rep)
  let out = ''
  for (const ch of s) {
    const lower = ch.toLowerCase()
    const m = map[lower] ?? (ch === 'I' ? 'И' : undefined)
    if (m === undefined) out += ch
    else out += ch === lower ? m : m.toUpperCase()
  }
  return out
}

export function translit(text, lang) {
  if (typeof text !== 'string') return text
  const [rules, map] = lang === 'kaa' ? [KAA_RULES, KAA_MAP] : [UZ_RULES, UZ_MAP]
  return text
    .split(PROTECT)
    .map((part, i) => {
      if (i % 2 === 1) return OVERRIDES[part] ?? part
      // Апостроф сразу после бренда (Knauf'ning) — это не тутуқ белгиси: оставляем «’».
      const afterBrand = i > 0 && new RegExp(`^${APOS}`).test(part)
      let s = convert(afterBrand ? part.slice(1) : part, rules, map)
      if (lang === 'uz') s = s.replace(new RegExp(APOS, 'g'), 'ъ')
      return afterBrand ? `’${s}` : s
    })
    .join('')
}

// Рекурсивно транслитерирует все строки объекта, кроме технических полей.
const SKIP_KEYS = new Set(['slugs', 'slug', 'id', 'img', 'href', 'cat', 'tag', 'tags', 'related', 'featured', 'path'])
export function translitDeep(value, lang, key) {
  if (key && SKIP_KEYS.has(key)) return value
  if (typeof value === 'string') return translit(value, lang)
  if (Array.isArray(value)) return value.map((v) => translitDeep(v, lang))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, translitDeep(v, lang, k)]))
  }
  return value
}
