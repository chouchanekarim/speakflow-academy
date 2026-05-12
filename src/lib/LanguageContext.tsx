'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Locale } from './translations';

type T = typeof translations.en;
interface LangCtx { locale: Locale; setLocale: (l: Locale) => void; t: T; dir: 'ltr' | 'rtl' }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Ctx = createContext({} as LangCtx);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  function setLocale(l: Locale) {
    setLocaleState(l);
    if (typeof window !== 'undefined') localStorage.setItem('speakflow-locale', l);
  }

  useEffect(() => {
    const saved = localStorage.getItem('speakflow-locale') as (Locale | null);
    if (saved && (['en', 'fr', 'ar'] as string[]).includes(saved)) setLocaleState(saved);
  }, []);

  const t = translations[locale] as T;
  const dir: ('ltr' | 'rtl') = translations[locale].dir as ('ltr' | 'rtl');

  useEffect(() => {
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', locale);
  }, [locale, dir]);

  const v: LangCtx = { locale, setLocale, t, dir };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export const useLanguage = (): LangCtx => useContext(Ctx);
