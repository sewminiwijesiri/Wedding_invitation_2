"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Languages } from "lucide-react";
import { Language, TRANSLATIONS, Translations } from "@/lib/translations";
import { useEnvelopeStage } from "./EnvelopeIntro";

const LANG_STORAGE_KEY = "ayesha_manuja_lang_v1";
const langListeners = new Set<() => void>();

function subscribeLang(callback: () => void) {
  langListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    langListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getLangSnapshot(): Language {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    return stored === "si" ? "si" : "en";
  } catch {
    return "en";
  }
}

function getServerLangSnapshot(): Language {
  return "en";
}

function setStoredLang(next: Language) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, next);
  } catch {
    // Ignore storage write issues
  }
  langListeners.forEach((cb) => cb());
}

interface LanguageContextValue {
  lang: Language;
  t: Translations;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  t: TRANSLATIONS.en,
  setLang: () => {},
  toggleLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setStoredLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    setStoredLang(lang === "en" ? "si" : "en");
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        t: TRANSLATIONS[lang],
        setLang,
        toggleLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const envelopeStage = useEnvelopeStage();
  const showControl = envelopeStage !== "closed";

  return (
    <AnimatePresence>
      {showControl && (
        <div className="pointer-events-none fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-50 flex justify-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            role="group"
            aria-label="Language switcher"
            className="pointer-events-auto inline-flex items-center h-9 rounded-full bg-ivory-card/90 backdrop-blur-md border border-gold-border shadow-[0_4px_14px_-8px_rgba(78,63,38,0.22)] p-0.5 gap-0.5"
          >
            <span className="pl-2 pr-1 text-gold-deep" aria-hidden="true">
              <Languages className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 h-7 rounded-full font-display text-[9px] tracking-[0.14em] uppercase transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-gold-deep text-white shadow-xs"
                  : "text-ink-secondary hover:text-gold-deep"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("si")}
              aria-pressed={lang === "si"}
              className={`px-2.5 h-7 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                lang === "si"
                  ? "bg-gold-deep text-white shadow-xs"
                  : "text-ink-secondary hover:text-gold-deep"
              }`}
            >
              සිංහල
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
