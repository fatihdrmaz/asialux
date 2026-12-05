/**
 * İç sayfa başlığı (A2): üstte ekmek kırıntısı, solda büyük başlık + giriş metni, sağda isteğe bağlı görsel
 * ya da içerik. Header 76 px sabit olduğu için üst boşluk onu hesaba katar.
 */
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export type Crumb = { href?: string; label: string };

export default function PageHeader({
  title,
  lead,
  crumbs = [],
  aside,
  children,
  navLabel = "Breadcrumb",
}: {
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  aside?: ReactNode;
  children?: ReactNode;
  /** Ekmek kırıntısı nav etiketi (dile göre) */
  navLabel?: string;
}) {
  return (
    <header className="container-page pb-10 pt-[calc(var(--header-h)+1.5rem)] md:pb-14 md:pt-[calc(var(--header-h)+2.5rem)]">
      {crumbs.length > 0 && (
        <nav aria-label={navLabel} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-label text-ink-600">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className={`grid gap-10 ${aside ? "lg:grid-cols-12 lg:items-end lg:gap-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : ""}>
          <h1 className="max-w-[18ch] text-balance text-display font-bold">{title}</h1>
          {lead && <p className="mt-6 max-w-[52ch] text-pretty text-body text-ink-600">{lead}</p>}
          {children}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </header>
  );
}
