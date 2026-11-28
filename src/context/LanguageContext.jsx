import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('bramso_lang') || 'ar';
    } catch {
      return 'ar';
    }
  });

  const isRTL = useMemo(() => language === 'ar', [language]);

  useEffect(() => {
    try {
      localStorage.setItem('bramso_lang', language);
    } catch {
      // Ignore
    }
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.title = language === 'ar' 
      ? 'برام سو – Bram So | حلويات ومخبوزات فاخرة'
      : 'Bram So | Gourmet Desserts & Bakery';
  }, [language, isRTL]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const setLang = useCallback((lang) => {
    if (lang === 'ar' || lang === 'en') {
      setLanguage(lang);
    }
  }, []);

  const t = useCallback(
    (keyPath) => {
      const keys = keyPath.split('.');
      let current = translations[language];
      for (const k of keys) {
        if (current && typeof current === 'object' && k in current) {
          current = current[k];
        } else {
          // Fallback to arabic or keyPath
          let fallback = translations['ar'];
          for (const fbKey of keys) {
            if (fallback && typeof fallback === 'object' && fbKey in fallback) {
              fallback = fallback[fbKey];
            } else {
              return keyPath;
            }
          }
          return fallback || keyPath;
        }
      }
      return current ?? keyPath;
    },
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      setLang,
      toggleLanguage,
      t,
      isRTL,
    }),
    [language, setLang, toggleLanguage, t, isRTL],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
