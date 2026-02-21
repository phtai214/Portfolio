"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Language, translations, Translations } from '@/lib/translations'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  isReady: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Get initial language - server-side safe
const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'en' // Always return 'en' on server
  
  const savedLanguage = localStorage.getItem('language') as Language
  if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'vi')) {
    return savedLanguage
  }
  
  // Detect browser language only on client
  const browserLang = navigator.language.toLowerCase()
  return browserLang.startsWith('vi') ? 'vi' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en') // Always start with 'en'
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Hydration is complete, now we can safely set language
    const initialLang = getInitialLanguage()
    setLanguageState(initialLang)
    setIsReady(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang)
    }
  }

  const value = {
    language,
    setLanguage,
    t: translations[language],
    isReady,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
