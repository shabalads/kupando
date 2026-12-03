import I18nText from "./I18nText";

function Icon({ type }: { type: "basket" | "route" | "money" }) {
  if (type === "basket") return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6"><path d="M3 10h18l-2 10H5L3 10Zm4 0 3-6m7 6-3-6M8 14v3m4-3v3m4-3v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  if (type === "route") return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6"><path d="M7 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9.8 15.8l4.4-4.6M7 13V8h7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M15 8.5c-.7-.7-1.7-1-3-1-1.7 0-3 .8-3 2.1 0 3 6 1.7 6 4.7 0 1.4-1.3 2.2-3 2.2-1.4 0-2.5-.4-3.3-1.2M12 6v12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
}

export default function ProblemSolution() {
  const pillars = [
    ["basket", "Celý nákupní seznam, ne jen jednotlivé akce", "Gesamte Einkaufsliste, nicht nur einzelne Aktionen", "Porovnáváme množství i slevové podmínky položek, které jste si opravdu do košíku vložili.", "Wir vergleichen Mengen und Rabattbedingungen der Produkte, die tatsächlich gekauft werden."],
    ["route", "Reálné náklady na cestu", "Reale Fahrtkosten", "Rozlišujeme samostatný nákup, který stojí cestu tam i zpět, od zajížďky po cestě.", "Wir unterscheiden einen separaten Einkauf mit Hin- und Rückfahrt von einem Umweg auf einer geplanten Route."],
    ["money", "Férové porovnání v jedné měně", "Fairer Vergleich in einer Währung", "Cena CZK i EUR se převede do výsledku CZK nebo EUR. Jeden košík, jednotný výsledek.", "CZK- und EUR-Preise werden in einer gemeinsamen Währung angezeigt. Ein Warenkorb, ein einheitliches Ergebnis."],
  ] as const;
  return (
    <section className="bg-[#F7F8FA] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
          <div><p className="text-sm font-extrabold uppercase tracking-[.12em] text-[#E0204A]"><I18nText cz="Proč nestačí sledovat slevy" de="Warum Rabatte allein nicht genügen" /></p><h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#141A21] sm:text-4xl"><I18nText cz="Levnější máslo nemusí znamenat levnější nákup" de="Billigere Butter bedeutet nicht unbedingt einen billigeren Einkauf" /></h2></div>
          <p className="max-w-2xl text-lg leading-8 text-[#4A5563] lg:justify-self-end">V letáku může české nebo bavorské zboží působit výhodněji. Kupando ale počítá konkrétní nákupní seznam a připočítá cestu. Pokud na palivu zaplatíte víc, než ušetříte, levnější košík nemusí být levněji celkově.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map(([type, title, titleDe, text, textDe], index) => <article key={title} className="rounded-[22px] border border-[#E6E9EE] bg-white p-6"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF1F3] text-[#E0204A]"><Icon type={type}/></div><p className="mt-5 text-xs font-bold text-[#B3123A]">0{index+1}</p><h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em]"><I18nText cz={title} de={titleDe} /></h3><p className="mt-3 leading-7 text-[#4A5563]"><I18nText cz={text} de={textDe} /></p></article>)}
        </div>
      </div>
    </section>
  );
}
