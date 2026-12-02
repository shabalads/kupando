"use client";

import { useLanguage } from "./LanguageProvider";

export default function I18nText({ cz, de }: { cz: React.ReactNode; de: React.ReactNode }) {
  const { language } = useLanguage();
  return <>{language === "CZ" ? cz : de}</>;
}
