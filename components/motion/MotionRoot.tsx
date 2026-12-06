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
 *
 * Reveal "fail-open"dır: CSS bir öğeyi yalnız bu bileşen onu `data-armed` ile izlemeye aldıysa gizler.
 * İzlenmeyen (ör. sonradan, ayrı bir commit'te eklenen) öğe görünür kalır; MutationObserver da
 * sonradan eklenen [data-reveal] öğelerini yakalayıp izlemeye alır. Görünür alandakiler hiç gizlenmez.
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
    if (!document.documentElement.classList.contains("motion-ok")) return;
    if (!("IntersectionObserver" in window)) return; // gizleme yok: içerik olduğu gibi görünür

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-inview", "");
            io.unobserve(e.target);
          }
        }
      },
      // Alt kenardan %15 önce tetiklenir: öğe ekrana girerken açılmış olur.
      { rootMargin: "0px 0px 15% 0px", threshold: 0 }
    );

    const arm = (scope: ParentNode) => {
      const els = scope.querySelectorAll<HTMLElement>("[data-reveal]:not([data-armed]):not([data-inview])");
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        // Zaten görünür alandakiler animasyonsuz kalır (LCP ve ilk görünüşü geciktirmesin).
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.setAttribute("data-inview", "");
          return;
        }
        el.setAttribute("data-armed", "");
        io.observe(el);
      });
    };

    arm(document);
    const mo = new MutationObserver((records) => {
      for (const rec of records) {
        rec.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          const el = n as HTMLElement;
          if (el.matches("[data-reveal]") && el.parentElement) arm(el.parentElement);
          else arm(el);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
