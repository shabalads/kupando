"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function PilotSignup() {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { language } = useLanguage();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) { setError(language === "CZ" ? "Zadejte platnou e-mailovou adresu." : "Bitte geben Sie eine gültige E-Mail-Adresse ein."); return; }
    setError(""); setSubmitted(true);
  };

  return (
    <section id="zapojit" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[28px] bg-[#FFF1F3] px-5 py-8 sm:px-8 lg:grid-cols-[1fr_.85fr] lg:p-12">
        <div><p className="text-sm font-extrabold uppercase tracking-[.12em] text-[#B3123A]">{language === "CZ" ? "Příprava pilotu" : "Pilotvorbereitung"}</p><h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">{language === "CZ" ? "Chcete být u spuštění pilotu?" : "Möchten Sie beim Pilotstart dabei sein?"}</h2><p className="mt-5 max-w-xl text-lg leading-8 text-[#4A5563]">{language === "CZ" ? "Zanechte e-mail a vybraný region. Informaci o pilotu vám zatím neposíláme – tato ukázka předvádí formulář bez skutečné registrace." : "Hinterlassen Sie Ihre E-Mail-Adresse und Region. Diese Vorschau zeigt das Formular; die Anmeldung wird noch nicht wirklich gespeichert."}</p></div>
        {submitted ? <div role="status" className="rounded-[22px] border border-[#E6E9EE] bg-white p-6"><p className="text-xl font-extrabold text-[#9E0F31]">{language === "CZ" ? "Děkujeme, jste na seznamu." : "Vielen Dank, Sie stehen auf der Liste."}</p><p className="mt-2 leading-7 text-[#4A5563]">{language === "CZ" ? "Poznámka: v této ukázce se e-mail nikam neodesílá. Funkční backend zatím není připojený." : "Hinweis: In dieser Vorschau wird die E-Mail-Adresse nicht gesendet. Ein Backend ist noch nicht verbunden."}</p></div> : <form onSubmit={submit} noValidate className="rounded-[22px] border border-[#E6E9EE] bg-white p-5 sm:p-6"><label htmlFor="email" className="text-sm font-bold">E-Mail</label><input id="email" type="email" value={email} onChange={(e)=>{setEmail(e.target.value); if(error)setError("");}} aria-invalid={!!error} aria-describedby={error?"email-error":undefined} placeholder="jan@example.cz" className="mt-2 h-12 w-full rounded-xl border border-[#E6E9EE] px-4 text-[#141A21] placeholder:text-[#5B6572]" /><p id="email-error" className="mt-2 min-h-5 text-sm font-bold text-[#B3123A]">{error}</p><label htmlFor="region" className="mt-3 block text-sm font-bold">{language === "CZ" ? "Region" : "Region"} <span className="font-medium text-[#5B6572]">({language === "CZ" ? "volitelné" : "optional"})</span></label><select id="region" value={region} onChange={(e)=>setRegion(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#E6E9EE] bg-white px-4"><option value="">{language === "CZ" ? "Vyberte kraj" : "Region auswählen"}</option><option>{language === "CZ" ? "Plzeňský kraj" : "Pilsner Region"}</option><option>{language === "CZ" ? "Jihočeský kraj" : "Südböhmische Region"}</option><option>{language === "CZ" ? "Karlovarský kraj" : "Karlsbader Region"}</option><option>Bayern</option></select><button type="submit" className="mt-5 flex min-h-12 w-full items-center justify-center rounded-full bg-[#E0204A] px-5 text-sm font-bold text-white hover:bg-[#C2153B]">{language === "CZ" ? "Chci sledovat pilot" : "Pilot verfolgen"}</button></form>}
      </div>
    </section>
  );
}
