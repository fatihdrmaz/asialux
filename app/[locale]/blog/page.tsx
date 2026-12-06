import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import PostCard from "@/components/blog/PostCard";
import { blogPosts, getPostContent } from "@/data/blog";
import { getAlternates, social } from "@/lib/seo";
import { localePath } from "@/lib/paths";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const ts = await getTranslations({ locale, namespace: "seo" });
  const title = t("title");
  const description = ts("blogDescription");
  return { title, description, alternates: getAlternates("blog", locale), ...social(locale, "blog", { title, description }) };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const posts = blogPosts
    .map((p) => ({ p, c: getPostContent(p, locale) }))
    .filter((x): x is { p: (typeof blogPosts)[number]; c: NonNullable<ReturnType<typeof getPostContent>> } => !!x.c);
  const [first, ...rest] = posts;

  return (
    <>
      <PageHeader title={t("title")} lead={t("subtitle")} />
      <div className="container-page pb-section md:pb-28">
        {first && (
          <article className="border-t border-line pt-10">
            <PostCard href={localePath(locale, `/blog/${first.p.slug}`)} image={first.p.image} date={first.p.date} title={first.c.title} excerpt={first.c.excerpt} locale={locale} large priority />
          </article>
        )}
        {rest.length > 0 && (
          <ul className="mt-16 grid gap-x-6 gap-y-14 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-3">
            {rest.map(({ p, c }) => (
              <li key={p.slug}>
                <article>
                  <PostCard href={localePath(locale, `/blog/${p.slug}`)} image={p.image} date={p.date} title={c.title} excerpt={c.excerpt} locale={locale} />
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
