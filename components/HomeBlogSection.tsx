import { getTranslations } from "next-intl/server";
import { blogPosts, getPostContent } from "@/data/blog";
import HomeBlogSectionClient from "./HomeBlogSectionClient";

const LATEST_COUNT = 3;

const DATE_LOCALES: Record<string, string> = {
  tr: "tr-TR",
  en: "en-GB",
  de: "de-DE",
  ru: "ru-RU",
  ar: "ar-EG",
};

export default async function HomeBlogSection({ locale }: { locale: string }) {
  const t = await getTranslations("blog");
  const th = await getTranslations("home");
  const latest = blogPosts.slice(0, LATEST_COUNT);
  const dateLocale = DATE_LOCALES[locale] ?? "tr-TR";
  const blogHref = locale === "tr" ? "/blog" : `/${locale}/blog`;

  const items = latest
    .map((post) => {
      const content = getPostContent(post, locale);
      if (!content) return null;
      return {
        slug: post.slug,
        date: post.date,
        image: post.image,
        title: content.title,
        excerpt: content.excerpt,
      };
    })
    .filter(Boolean) as { slug: string; date: string; image: string; title: string; excerpt: string }[];

  return (
    <HomeBlogSectionClient
      locale={locale}
      blogHref={blogHref}
      items={items}
      sectionTitle={th("blogTitle")}
      viewAllLabel={t("viewAll")}
      dateLocale={dateLocale}
    />
  );
}
