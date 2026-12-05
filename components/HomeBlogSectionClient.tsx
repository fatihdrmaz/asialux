import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonOutline } from "@/components/ui/Button";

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
    <section aria-labelledby="home-blog-title" className="container-page py-section md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="home-blog-title" className="text-headline font-bold" data-reveal="soft">
          {sectionTitle}
        </h2>
        <ButtonOutline href={blogHref}>{viewAllLabel}</ButtonOutline>
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {items.map((post, i) => {
            const href = locale === "tr" ? `/blog/${post.slug}` : `/${locale}/blog/${post.slug}`;
            return (
              <li key={post.slug} data-reveal="soft" style={{ transitionDelay: `${i * 80}ms` }}>
                <Link href={href} className="group block rounded-tile">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-tile bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={600}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045]"
                    />
                    <span className="absolute bottom-3 end-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                    </span>
                  </div>
                  <time dateTime={post.date} className="tabular mt-5 block text-label text-ink-600">
                    {new Date(post.date).toLocaleDateString(dateLocale, { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h3 className="mt-2 text-balance text-[1.375rem] font-semibold leading-snug tracking-[-0.02em]">{post.title}</h3>
                </Link>
              </li>
            );
          })}
      </ul>
    </section>
  );
}
