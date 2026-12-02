import I18nText from "./I18nText";

export default function PilotInfo() {
  return (
    <section id="pilot" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rounded-[28px] border border-[#E6E9EE] bg-[#F7F8FA] p-5 sm:p-8">
            <span className="inline-flex rounded-full bg-[#FFF1F3] px-3 py-2 text-xs font-bold text-[#9E0F31]"><I18nText cz="Návrh a příprava pilotu" de="Entwurf und Pilotvorbereitung" /></span>
            <h2 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"><I18nText cz="Pilot nejprve ověřuje data a reálný užitek" de="Der Pilot prüft zuerst Daten und echten Nutzen" /></h2>
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
              {[['50–100','produktů'],['2–4','konkrétní prodejny'],['CZ + DE','mobilní web']].map(([num,label])=> <div key={label} className="rounded-2xl bg-white p-3 sm:p-5"><p className="text-xl font-extrabold sm:text-3xl">{num}</p><p className="mt-1 text-xs leading-5 text-[#5B6572] sm:text-sm">{label}</p></div>)}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2"><div><h3 className="text-lg font-extrabold">Hlavní výzva: data</h3><p className="mt-2 leading-7 text-[#4A5563]">Eurostat ukazuje agregáty, nikoli cenu konkrétního košíku v konkrétní den. Pilot proto staví na vlastním ověřování cen a jasném označení chybějících údajů.</p></div><div><h3 className="text-lg font-extrabold">Čím se Kupando liší</h3><p className="mt-2 leading-7 text-[#4A5563]">Slevové agregátory jako Kupi.cz i lokální srovnávače jako Cenito řeší především jednu zemi. Kupando porovná jeden seznam napříč hranicí a započítá cestu.</p></div></div>
          </div>
          <aside className="rounded-[28px] bg-[#141A21] p-5 text-white sm:p-8">
            <p className="text-sm font-extrabold text-[#FFE3E9]">Férovost a financování</p><h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em]">Základní používání bude zdarma</h2><p className="mt-5 leading-7 text-[#E7EAF0]">Budoucí příjmy mohou přicházet z reklamy a jasně označených sponzorovaných nabídek. V každém případě nikdy nebudou ovlivňovat pořadí ani výpočet výhodnosti.</p><div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-sm font-bold">Pořadí = reálná celková částka</p><p className="mt-2 text-sm text-[#E7EAF0]">Sponzorování nesmí měnit cenu košíku ani cestovné.</p></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
