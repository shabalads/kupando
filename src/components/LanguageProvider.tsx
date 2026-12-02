"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "CZ" | "DE";

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: "CZ",
  setLanguage: () => undefined,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("CZ");

  useEffect(() => {
    document.documentElement.lang = language === "CZ" ? "cs" : "de";
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
