/** Yazı kartı (A2): görsel 22 px karo, hover'da yavaş yakınlaşma ve ok halkası, tarih + başlık (+ özet). */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, sized, srcSetFor } from "@/lib/images";

export default function PostCard({
  href,
  image,
  date,
  title,
  excerpt,
  locale,
  large = false,
  priority = false,
}: {
  href: string;
  image: string;
  date: string;
  title: string;
  excerpt?: string;
  locale: string;
  large?: boolean;
  priority?: boolean;
}) {
  return (
    <Link href={href} className={`group block rounded-tile ${large ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-12" : ""}`}>
      <div className={`relative overflow-hidden rounded-tile bg-surface ${large ? "aspect-[16/10] lg:col-span-7" : "aspect-[4/3]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sized(image, large ? 1200 : 800)}
          srcSet={srcSetFor(image)}
          sizes={large ? "(min-width:1024px) 58vw, 100vw" : "(min-width:768px) 33vw, 100vw"}
          alt=""
          width={1200}
          height={800}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045]"
        />
        <span className="absolute bottom-3 end-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </span>
      </div>
      <div className={large ? "mt-6 lg:col-span-5 lg:mt-0" : "mt-5"}>
        <time dateTime={date} className="block text-label text-ink-600 tabular">
          {formatDate(date, locale)}
        </time>
        <h2 className={`mt-2 text-balance ${large ? "text-headline-sm font-bold" : "text-title-lg font-semibold"}`}>{title}</h2>
        {excerpt && <p className="mt-3 max-w-prose text-pretty text-body text-ink-600">{excerpt}</p>}
      </div>
    </Link>
  );
}
