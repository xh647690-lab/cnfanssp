import { dictionary } from './languages.js'
import { editorialMessages } from './messages.js'
import { locales } from './ui.js'

const editorialFiles = import.meta.glob('./translations/*.json', { eager: true, import: 'default' })
const jersey = {
  en:'Jersey', zh:'球衣', de:'Trikot', es:'Camiseta deportiva', fr:'Maillot',
  it:'Maglia sportiva', pt:'Camisa esportiva', nl:'Sportshirt', pl:'Koszulka sportowa',
  ro:'Tricou sportiv', sv:'Matchtröja', da:'Sportstrøje', fi:'Pelipaita', cs:'Dres',
  hu:'Mez', el:'Φανέλα', tr:'Forma', uk:'Спортивна майка', ja:'ユニフォーム',
  ko:'유니폼', id:'Jersi', vi:'Áo đấu',
}
const navLabels = {
  en:'Main navigation', zh:'主导航', de:'Hauptnavigation', es:'Navegación principal',
  fr:'Navigation principale', it:'Navigazione principale', pt:'Navegação principal',
  nl:'Hoofdnavigatie', pl:'Nawigacja główna', ro:'Navigare principală',
  sv:'Huvudnavigering', da:'Hovednavigation', fi:'Päänavigaatio', cs:'Hlavní navigace',
  hu:'Fő navigáció', el:'Κύρια πλοήγηση', tr:'Ana gezinme', uk:'Головна навігація',
  ja:'メインナビゲーション', ko:'주 메뉴', id:'Navigasi utama', vi:'Điều hướng chính',
}

export function pageMessages(content, sharedKeys) {
  const pageKeys = Array.from(content.matchAll(/\bdata-t(?:-label|-placeholder|-content)?="([^"]+)"/g), match => match[1])
  const keys = new Set([...sharedKeys, ...pageKeys])
  const translations = Object.fromEntries(Object.keys(locales).map(locale => {
    const editorial = locale === 'en' ? editorialMessages : editorialFiles[`./translations/${locale}.json`]
    if (!editorial) throw new Error(`Missing editorial translations for ${locale}`)
    const labels = { ...editorial, ...dictionary[locale], navLabel: navLabels[locale] }
    const selected = { jersey: jersey[locale] }
    for (const key of keys) {
      if (!labels[key]?.trim()) throw new Error(`Missing ${locale} translation for ${key}`)
      selected[key] = labels[key]
    }
    return [locale, selected]
  }))
  return JSON.stringify(translations).replace(/</g, '\\u003c')
}
