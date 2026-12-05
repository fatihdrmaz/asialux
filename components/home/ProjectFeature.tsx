import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { PROJECT_PHOTO } from "@/data/spaces";
import { localePath } from "@/lib/paths";
import Photo from "@/components/motion/Photo";

export default async function ProjectFeature() {
  const t = await getTranslations("home");
  const locale = await getLocale();

  return (
    <section aria-labelledby="project-title" className="relative py-20 md:py-section-lg">
      <div data-reveal="clip">
        <Photo
          name={PROJECT_PHOTO.image}
          alt={t("projectPhotoAlt")}
          width={PROJECT_PHOTO.width}
          height={PROJECT_PHOTO.height}
          sizes="100vw"
          parallax={7}
          frame="16 / 9"
          className="md:![aspect-ratio:21/9]"
        />
      </div>
      <div className="mx-auto max-w-page px-5 md:px-10">
        <div className="relative -mt-0 bg-paper pt-8 md:-mt-28 md:max-w-xl md:p-10 md:ps-0 lg:-mt-36">
          <h2 id="project-title" className="font-display text-display-md font-medium">
            {t("projectTitle")}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-stone-700 text-pretty">{t("projectLead")}</p>
          <Link
            href={localePath(locale, "/applications")}
            className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium underline decoration-stone-300 underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            {t("projectLink")}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
