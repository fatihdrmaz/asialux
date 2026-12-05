"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Sayfa geneli hareket katmanı:
 * - `prefers-reduced-motion` yoksa <html> üzerine `motion-ok` ekler (CSS reveal'ler bu sınıfa bağlı;
 *   JS yoksa ya da hareket azaltma açıksa içerik olduğu gibi görünür).
 * - Lenis ile yumuşak kaydırma (yalnız masaüstü tekerlek; dokunmatikte yerel kaydırma kalır).
 * - [data-reveal] öğeleri görünür alana girince `data-inview` alır.
 */
export default function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const root = document.documentElement;
    root.classList.add("motion-ok");

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onChange = () => {
      if (media.matches) {
        root.classList.remove("motion-ok");
        lenis.destroy();
        cancelAnimationFrame(raf);
      }
    };
    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
      cancelAnimationFrame(raf);
      lenis.destroy();
      root.classList.remove("motion-ok");
    };
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-inview", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-inview", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => {
      // İlk ekranda zaten görünenler animasyonsuz kalsın (LCP'yi geciktirmemek için).
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) el.setAttribute("data-inview", "");
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
