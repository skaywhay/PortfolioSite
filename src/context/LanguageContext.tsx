'use client'

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

import enTranslations from '@/locales/en.json'
import ruTranslations from '@/locales/ru.json'

type Language = 'en' | 'ru'

interface Translations {
  [key: string]: string | Translations
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, string>) => string
}

const translations: Record<Language, Translations> = {
  en: enTranslations,
  ru: ruTranslations,
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

let memoryLanguage: Language | null = null
const listeners = new Set<() => void>()

function getClientLanguage(): Language {
  if (memoryLanguage) return memoryLanguage
  try {
    const saved = localStorage.getItem('language')
    if (saved === 'en' || saved === 'ru') return saved
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return navigator.language.slice(0, 2) === 'ru' ? 'ru' : 'en'
}

function getServerLanguage(): Language {
  return 'en'
}

function subscribeLanguage(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'language') {
      memoryLanguage = null
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function getNestedTranslation(obj: Translations, key: string): string {
  const keys = key.split('.')
  let current: Translations | string = obj
  for (const k of keys) {
    if (typeof current === 'object' && current !== null && k in current) {
      current = current[k] as Translations
    } else {
      return key
    }
  }
  return typeof current === 'string' ? current : key
}

function interpolate(template: string, params?: Record<string, string>): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, key) => params[key] || match)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguage,
    getServerLanguage
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: Language) => {
    memoryLanguage = lang
    try {
      localStorage.setItem('language', lang)
    } catch {
      // Ignore storage write errors
    }
    listeners.forEach((listener) => listener())
  }

  const t = (key: string, params?: Record<string, string>) => {
    const dict = translations[language]
    const translation = getNestedTranslation(dict, key)
    return interpolate(translation, params)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
