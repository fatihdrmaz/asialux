"use client";

/**
 * Düğmeler (DESIGN.md › Components › Buttons).
 *  - ButtonPrimary: mürekkep hap + 36 px camgöbeği ok noktası; hover'da nokta kayar ve -8° döner.
 *  - ButtonOutline: `line` çerçeve, hover'da mürekkep çerçeve.
 * İkisi de isteğe bağlı React Bits Magnet (hafif manyetik çekim) ile sarılır.
 * `href` dış bağlantıysa (http, tel:, mailto:) <a>, değilse next/link kullanılır.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Magnet from "@/components/ui/reactbits/Magnet";

type Common = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Manyetik çekim; false ile kapatılır */
  magnet?: boolean;
  /** Arayüz ikonu (varsayılan: ileri ok, RTL'de aynalı) */
  icon?: ReactNode;
  onClick?: () => void;
};

const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href);

function Anchor({ href, className, children, onClick }: { href: string; className: string; children: ReactNode; onClick?: () => void }) {
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={className} onClick={onClick} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function withMagnet(node: ReactNode, on: boolean, strength = 3, maxOffset = 10) {
  if (!on) return node;
  return (
    <Magnet padding={48} magnetStrength={strength} maxOffset={maxOffset}>
      {node}
    </Magnet>
  );
}

export function ButtonPrimary({ href, children, className = "", magnet = true, icon, onClick, tone = "ink" }: Common & { tone?: "ink" | "paper" }) {
  const toneCls = tone === "ink" ? "bg-ink text-paper hover:bg-ink-800" : "bg-paper text-ink hover:bg-ink-100";
  return withMagnet(
    <Anchor
      href={href}
      onClick={onClick}
      className={`group inline-flex min-h-[52px] items-center gap-3 rounded-full py-2 pe-2 ps-6 text-[15px] font-medium transition-colors duration-300 ${toneCls} ${className}`}
    >
      {children}
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:rotate-[-8deg] rtl:group-hover:-translate-x-0.5 rtl:group-hover:rotate-[8deg]">
        {icon ?? <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />}
      </span>
    </Anchor>,
    magnet
  );
}

export function ButtonOutline({ href, children, className = "", magnet = true, icon, onClick, tone = "ink" }: Common & { tone?: "ink" | "paper" }) {
  const toneCls = tone === "ink" ? "border-line text-ink hover:border-ink" : "border-paper/30 text-paper hover:border-paper";
  return withMagnet(
    <Anchor
      href={href}
      onClick={onClick}
      className={`group inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 py-3 text-[14px] font-medium transition-colors duration-300 ${toneCls} ${className}`}
    >
      {children}
      {icon === undefined ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
      ) : (
        icon
      )}
    </Anchor>,
    magnet,
    4,
    6
  );
}
