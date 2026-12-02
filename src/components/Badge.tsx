"use client";

import { useLanguage } from "./LanguageProvider";

export default function Badge({ type }: { type: "model" | "preview" }) {
  const { language } = useLanguage();
  const label =
    type === "model"
      ? language === "CZ"
        ? "Modelový příklad"
        : "Modellbeispiel"
      : language === "CZ"
      ? "Náhled aplikace"
      : "App-Vorschau";
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full px-3 py-1 text-xs font-bold ${
        type === "model"
          ? "bg-[#FFF1F3] text-[#9E0F31]"
          : "bg-[#F7F8FA] text-[#4A5563]"
      }`}
    >
      {label}
    </span>
  );
}
