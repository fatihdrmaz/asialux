"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Kolay geçiş: out-expo. CSS'teki --ease-out-expo ve Tailwind `ease-out-expo` ile aynı. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Hydration-güvenli "hareket azaltma": ilk render'da (sunucu ve istemci) false,
 * mount sonrası tarayıcının gerçek tercihi. Böylece SSR çıktısı ile istemci eşleşir.
 */
export function useReducedMotionSafe(): boolean {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? !!pref : false;
}

/** Sayfa `threshold` pikselden fazla kaydırıldı mı (header gölgesi için). */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return scrolled;
}

type LenisLike = { stop: () => void; start: () => void };

/** Menü/diyalog açıkken sayfa kaydırmasını (Lenis dahil) kilitler. */
export function setScrollLock(locked: boolean) {
  document.body.style.overflow = locked ? "hidden" : "";
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
}
