import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import PageHeader from "@/components/site/PageHeader";
import PostCard from "@/components/blog/PostCard";
import ContactCard from "@/components/home/ContactCard";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getPost, getPostContent } from "@/data/blog";
import { formatDate, sized, srcSetFor } from "@/lib/images";
import { breadcrumbLd, getAlternates, getBaseUrl, ORGANIZATION_ID, social } from "@/lib/seo";
import { localePath } from "@/lib/paths";

type Props = { params: { locale: string; slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  const content = getPostContent(post, locale);
  if (!content) return { title: "Blog" };
  return {
    title: content.title,
    description: content.excerpt,
    alternates: getAlternates(`blog/${slug}`, locale),
    ...social(locale, `blog/${slug}`, {
      title: content.title,
      description: content.excerpt,
      images: [{ url: sized(post.image, 1200), width: 1200, height: 630, alt: content.title }],
      type: "article",
      publishedTime: post.date,
    }),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const tn = await getTranslations("nav");

  const post = getPost(slug);
  if (!post) notFound();
  const content = getPostContent(post, locale);
  if (!content) notFound();

  const words = [content.excerpt, ...content.body].join(" ").split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const others = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const base = getBaseUrl();
  const postUrl = `${base}${localePath(locale, `/blog/${slug}`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    mainEntityOfPage: postUrl,
    headline: content.title,
    description: content.excerpt,
    image: [sized(post.image, 1200)],
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: locale,
    url: postUrl,
    author: { "@type": "Organization", name: "Asialux", url: `${base}/` },
    publisher: { "@id": ORGANIZATION_ID() },
  };
  const crumbsLd = breadcrumbLd(locale, [
    { name: t("title"), path: "/blog" },
    { name: content.title, path: `/blog/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={[ld, crumbsLd]} />
      <PageHeader
        navLabel={tn("breadcrumb")}
        crumbs={[{ href: localePath(locale, "/blog"), label: t("title") }, { label: content.title }]}
        title={<span className="block text-headline">{content.title}</span>}
      >
        <p className="mt-6 flex flex-wrap gap-x-4 text-ui-sm text-ink-600">
          <time dateTime={post.date} className="tabular">
            {formatDate(post.date, locale)}
          </time>
          <span aria-hidden>·</span>
          <span>{t("readingTime", { minutes })}</span>
        </p>
      </PageHeader>

      <div className="container-page">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sized(post.image, 1600)}
          srcSet={srcSetFor(post.image)}
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="aspect-[16/9] w-full rounded-frame object-cover md:aspect-[21/9]"
        />
      </div>

      <article className="container-page py-section md:py-24">
        <div className="mx-auto max-w-[62ch] rtl:max-w-[52ch]">
          <p className="text-pretty text-title-lg font-semibold leading-snug">{content.excerpt}</p>
          <div className="mt-8 space-y-6 text-pretty text-article text-ink-800">
            {content.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="container-page pb-section md:pb-28" aria-labelledby="more-posts">
          <h2 id="more-posts" className="text-headline-sm font-bold">
            {t("morePosts")}
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {others.map((p) => {
              const c = getPostContent(p, locale);
              if (!c) return null;
              return (
                <li key={p.slug}>
                  <PostCard href={localePath(locale, `/blog/${p.slug}`)} image={p.image} date={p.date} title={c.title} locale={locale} />
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <ContactCard />
    </>
  );
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}
