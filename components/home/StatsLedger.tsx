import { getTranslations } from "next-intl/server";

/** Sahibin onayladığı rakamlar: aynen korunur. */
const STATS = [
  { key: "countries", value: "50+" },
  { key: "projects", value: "1000+" },
  { key: "years", value: "20+" },
  { key: "products", value: "500+" },
] as const;

export default async function StatsLedger() {
  const t = await getTranslations("stats");
  const th = await getTranslations("home");

  return (
    <section aria-labelledby="stats-title" className="border-b border-stone-200">
      <h2 id="stats-title" className="sr-only">
        {th("statsTitle")}
      </h2>
      <dl className="mx-auto grid max-w-page grid-cols-2 px-5 md:px-10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.key}
            className={`flex flex-col-reverse gap-1 py-8 md:py-10 ${
              i % 2 === 1 ? "border-s border-stone-200 ps-5 md:ps-8" : ""
            } ${i >= 2 ? "border-t border-stone-200 lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-s lg:ps-8" : ""
            }`}
          >
            <dt className="text-[13px] font-medium text-stone-600">{t(s.key)}</dt>
            <dd className="tabular font-display text-display-md font-medium">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
