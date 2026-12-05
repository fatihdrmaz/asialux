import { getTranslations } from "next-intl/server";

const REFERENCES = [
  { name: "Avec", logo: "/images/references/avec.png" },
  { name: "Bambi", logo: "/images/references/bambi.jpg" },
  { name: "Bluemint", logo: "/images/references/bluemint.png" },
  { name: "Chamada Hotels", logo: "/images/references/chamada_hotels.png" },
  { name: "Giovanni Gentile", logo: "/images/references/giovanni%20gentile.png" },
  { name: "Gratis", logo: "/images/references/gratis.png" },
  { name: "Kronotrop", logo: "/images/references/kronotrop.jpeg" },
];

export default async function ReferencesRow() {
  const t = await getTranslations("home");

  return (
    <section aria-labelledby="references-title" className="border-y border-stone-200">
      <div className="mx-auto grid max-w-page gap-8 px-5 py-14 md:px-10 lg:grid-cols-12 lg:items-center lg:py-16">
        <h2 id="references-title" className="font-display text-2xl leading-tight lg:col-span-3">
          {t("referencesTitle")}
        </h2>
        <ul className="grid grid-cols-3 items-center gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-9 lg:grid-cols-7">
          {REFERENCES.map((r) => (
            <li key={r.name} className="flex h-14 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.logo}
                alt={r.name}
                width={140}
                height={56}
                loading="lazy"
                decoding="async"
                className="max-h-12 w-auto max-w-[120px] object-contain mix-blend-multiply grayscale opacity-75 transition-[filter,opacity] duration-500 ease-out-expo hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
