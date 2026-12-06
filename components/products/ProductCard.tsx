/**
 * Ürün kartı (A2): ürün fotoğrafı karo içinde, hover / odakta sıcak ışık (ürünün arkasında değil,
 * üstünde `multiply` — fotoğraf opak), görsel 1.045 ölçeklenir, ok halkası belirir.
 * Metin gerçek veriden: kod (başlık), seri adı, "W · K · IP" satırı. Veri yoksa ürün grubu adı.
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { specLine, type ProductCardData } from "@/lib/catalog";
import { productImg } from "@/lib/productImages";

const AMBIENT = "radial-gradient(75% 70% at 50% 42%, rgb(var(--light-soft) / 0.5), rgb(var(--light-soft) / 0) 72%)";
const CORE = "radial-gradient(26% 24% at 50% 42%, rgb(var(--light) / 0.7), rgb(var(--light) / 0) 70%)";

export default function ProductCard({
  card,
  href,
  groupName,
  priority = false,
}: {
  card: ProductCardData;
  href: string;
  /** Spec satırı boşsa gösterilen ürün grubu adı */
  groupName: string;
  priority?: boolean;
}) {
  const line = specLine(card);
  return (
    <Link href={href} className="group block rounded-tile">
      <div className="relative isolate aspect-[4/5] overflow-hidden rounded-tile bg-cutout">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...productImg(card.image)}
          // Izgara: mobil 2, md 3, lg 4 kolon (sayfa en fazla 1440 px)
          sizes="(min-width: 1440px) 330px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 50vw"
          alt=""
          width={600}
          height={750}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-multiply transition-opacity delay-100 duration-[1300ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: AMBIENT }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 scale-75 opacity-0 mix-blend-multiply transition-[opacity,transform] duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
          style={{ background: CORE }}
        />
        <span className="absolute bottom-3 end-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </span>
      </div>
      <div className="mt-4">
        <h3 className="flex items-baseline justify-between gap-3 text-title font-semibold">
          <bdi className="tabular">{card.code}</bdi>
          {card.series && <bdi className="truncate text-label font-medium tracking-[0.02em] text-ink-600">{card.series}</bdi>}
        </h3>
        <p className="mt-1 text-label text-ink-600 tabular">{line ? <bdi>{line}</bdi> : groupName}</p>
      </div>
    </Link>
  );
}
