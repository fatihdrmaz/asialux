"use client";

/**
 * Masaüstü açılır menü (mega menü), A2 dili.
 * - Tetikleyici <button aria-expanded aria-controls>: fareyle üzerine gelince (kısa gecikme) açılır, tıklamayla
 *   aç / kapa; dokunmatikte ilk dokunuş açar (bağlantı değil düğme). "Tümü" ilk öğe olarak panelde.
 * - Klavye: Enter / Space / ↓ açar ve ilk öğeye odaklanır; panelde ↑ ↓ Home End gezinir; Esc kapatır ve odağı
 *   tetikleyiciye verir; odak menüden çıkınca kapanır.
 * - Panel: solda liste (ürün sayısıyla), sağda üzerine gelinen / odaklanan öğenin kesiti ya da fotoğrafı.
 * - İnce açılış: opaklık + 6 px yükselme (200 ms); hareket azaltmada yalnız opaklık.
 */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { localePath } from "@/lib/paths";
import type { MenuGroup, MenuItem } from "@/components/site/menu";

export function useMenuLabel() {
  const tp = useTranslations("products");
  const ta = useTranslations("applications");
  const tn = useTranslations("nav");
  const tm = useTranslations("menu");
  return useCallback(
    (it: MenuItem) => {
      const tt = { products: tp, applications: ta, nav: tn, menu: tm }[it.label.ns];
      return tt(it.label.key as never);
    },
    [tp, ta, tn, tm]
  );
}

export default function MegaMenu({ group, active, open, onOpen, onClose }: { group: MenuGroup; active: boolean; open: boolean; onOpen: () => void; onClose: () => void }) {
  const tn = useTranslations("nav");
  const tm = useTranslations("menu");
  const label = useMenuLabel();
  const locale = useLocale();
  const id = useId();
  const panelId = `mega-${group.id}-${id.replace(/:/g, "")}`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [preview, setPreview] = useState(0);

  useEffect(() => {
    if (!open) setPreview(0);
  }, [open]);

  const links = () => Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[data-mega-item]") ?? []);
  const focusItem = (i: number) => {
    const l = links();
    if (!l.length) return;
    const k = (i + l.length) % l.length;
    l[k].focus();
    setPreview(k);
  };

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onOpen, 90);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onClose, 160);
  };

  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      onOpen();
      requestAnimationFrame(() => focusItem(0));
    }
  };
  const onPanelKey = (e: React.KeyboardEvent) => {
    const l = links();
    const i = l.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(i + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusItem(l.length - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      triggerRef.current?.focus();
    }
  };

  const current = group.items[preview] ?? group.items[0];
  const many = group.items.length > 8;

  return (
    <li
      onPointerEnter={hoverOpen}
      onPointerLeave={hoverClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) onClose();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen())}
        onKeyDown={onTriggerKey}
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-ui-sm font-medium transition-[background-color,color,box-shadow] duration-300 hover:bg-paper hover:text-ink hover:shadow-[0_1px_2px_rgb(var(--ink-950)/0.06)] ${
          active || open ? "bg-paper text-ink shadow-[0_1px_2px_rgb(var(--ink-950)/0.06)]" : "text-ink-700"
        }`}
      >
        {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
        {tn(group.label as never)}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      <div
        id={panelId}
        ref={panelRef}
        onKeyDown={onPanelKey}
        hidden={!open}
        className="absolute inset-x-0 top-full pt-2"
      >
        <div className="container-page">
          <div className="mega-panel grid overflow-hidden rounded-frame border border-line bg-paper shadow-menu md:grid-cols-12">
            <ul className={`p-3 md:col-span-7 ${many ? "columns-2 gap-x-2 [&>li]:break-inside-avoid" : ""}`} aria-label={tn(group.label as never)}>
              {group.items.map((it, i) => (
                <li key={it.href}>
                  <Link
                    data-mega-item
                    href={localePath(locale, it.href)}
                    onClick={onClose}
                    onPointerEnter={() => setPreview(i)}
                    onFocus={() => setPreview(i)}
                    className={`flex min-h-11 items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-ui transition-colors duration-200 ${
                      preview === i ? "bg-surface text-ink" : "text-ink-700"
                    } ${i === 0 ? "font-semibold" : ""}`}
                  >
                    <span>{label(it)}</span>
                    {it.count != null && <span className="text-label text-ink-600 tabular">{it.count}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden border-s border-line p-3 md:col-span-5 md:block" aria-hidden>
              <div className={`relative h-full min-h-[18rem] overflow-hidden rounded-card ${current.imgKind === "cutout" ? "bg-cutout" : "bg-ink"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={current.img}
                  src={current.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`mega-preview absolute inset-0 h-full w-full ${current.imgKind === "cutout" ? "object-contain p-6" : "object-cover"}`}
                />
                {current.imgKind === "photo" && <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />}
                <div className={`absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 ${current.imgKind === "photo" ? "text-paper" : "text-ink"}`}>
                  <span>
                    <span className="block text-title-lg font-semibold">{label(current)}</span>
                    {current.count != null && <span className="text-label opacity-80">{tm("count", { count: current.count })}</span>}
                  </span>
                  <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
