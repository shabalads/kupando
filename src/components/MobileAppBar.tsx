"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function MobileAppBar() {
  const { language } = useLanguage();
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(() => typeof window !== "undefined" && window.matchMedia("(display-mode: standalone)").matches);

  useEffect(() => {
    const handleInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };

    const handleInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", handleInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const install = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <>
      {installPrompt && !installed && (
        <button
          type="button"
          onClick={install}
          className="fixed bottom-20 left-3 right-3 z-40 flex min-h-12 items-center justify-center rounded-full bg-[#141A21] px-5 text-sm font-bold text-white shadow-xl sm:hidden"
        >
          {language === "CZ" ? "Přidat Kupando na telefon" : "Kupando zum Telefon hinzufügen"}
        </button>
      )}
      <nav aria-label={language === "CZ" ? "Mobilní navigace" : "Mobile Navigation"} className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E6E9EE] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
        <div className="grid grid-cols-4">
          {[
            ["#jak", language === "CZ" ? "Jak to funguje" : "So geht's"],
            ["#priklad", language === "CZ" ? "Výpočet" : "Berechnung"],
            ["#pilot", language === "CZ" ? "Pilot" : "Pilot"],
            ["#zapojit", language === "CZ" ? "Přidat se" : "Mitmachen"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="flex min-h-[58px] items-center justify-center px-1 text-center text-[11px] font-bold text-[#4A5563]">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
