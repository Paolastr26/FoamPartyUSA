import { createContext } from 'react';
import { translations } from '../translations';

export type Language = 'en' | 'es';
export type TranslationStrings = typeof translations.en;

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationStrings;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
