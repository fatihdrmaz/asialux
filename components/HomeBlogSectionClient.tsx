import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type HomeBlogItem = {
  slug: string;
  date: string;
  image: string;
  title: string;
  excerpt: string;
};

type Props = {
  locale: string;
  blogHref: string;
  items: HomeBlogItem[];
  sectionTitle: string;
  viewAllLabel: string;
  dateLocale: string;
};

export default function HomeBlogSectionClient({
  locale,
  blogHref,
  items,
  sectionTitle,
  viewAllLabel,
  dateLocale,
}: Props) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="home-blog-title" className="py-20 md:py-section-lg">
      <div className="mx-auto max-w-page px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="home-blog-title" className="font-display text-display-md font-medium">
            {sectionTitle}
          </h2>
          <Link
            href={blogHref}
            className="group inline-flex items-center gap-2 text-[15px] font-medium underline decoration-stone-300 underline-offset-[6px] hover:decoration-ink"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {items.map((post, i) => {
            const href = locale === "tr" ? `/blog/${post.slug}` : `/${locale}/blog/${post.slug}`;
            return (
              <li key={post.slug} data-reveal="rise" style={{ transitionDelay: `${i * 80}ms` }}>
                <Link href={href} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={600}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>
                  <time dateTime={post.date} className="tabular mt-5 block text-[13px] text-stone-600">
                    {new Date(post.date).toLocaleDateString(dateLocale, { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h3 className="mt-2 font-display text-[1.6rem] leading-snug text-balance">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px] rtl:bg-right-bottom">
                      {post.title}
                    </span>
                  </h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
