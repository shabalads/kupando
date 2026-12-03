import I18nText from "./I18nText";

export default function HowItWorks() {
  const steps = [
    ["Sestavíte nákupní seznam", "Sie erstellen Ihre Einkaufsliste", "Zvolíte položky a množství, která skutečně chcete koupit.", "Sie wählen Artikel und Mengen, die Sie tatsächlich kaufen möchten."],
    ["Zadáte výchozí bod a typ cesty", "Sie geben Startort und Fahrtart ein", "Rozlišíte samostatný nákup od zajížďky po cestě.", "Sie unterscheiden einen separaten Einkauf von einem Umweg."],
    ["Porovnáme košík v CZ a DE obchodech", "Wir vergleichen den Warenkorb in CZ- und DE-Geschäften", "Převedeme EUR a CZK, zobrazíme datum ověření cen, podmínky slev i chybějící data.", "Wir rechnen EUR und CZK um und zeigen Preisstand, Rabattbedingungen und fehlende Daten."],
    ["Vidíte celkovou částku", "Sie sehen den Gesamtbetrag", "Porovnáme cenu košíku i dopravy a ukážeme, která varianta je výhodnější.", "Wir vergleichen Warenkorb und Fahrtkosten und zeigen, welche Variante günstiger ist."],
  ];
  return (
    <section id="jak" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[.12em] text-[#E0204A]"><I18nText cz="Jak Kupando funguje" de="So funktioniert Kupando" /></p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"><I18nText cz="Od seznamu k celkové ceně ve čtyřech krocích" de="Vom Einkaufszettel zum Gesamtbetrag in vier Schritten" /></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title,titleDe,text,textDe],index)=><article key={title} className="relative rounded-[22px] border border-[#E6E9EE] bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0204A] text-sm font-extrabold text-white">{index+1}</span><h3 className="mt-5 text-lg font-extrabold"><I18nText cz={title} de={titleDe} /></h3><p className="mt-3 leading-7 text-[#4A5563]"><I18nText cz={text} de={textDe} /></p></article>)}
        </div>
      </div>
    </section>
  );
}
