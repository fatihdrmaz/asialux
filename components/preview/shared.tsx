"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CUTOUT_BG } from "./data";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Kesit görseli + hover'da "ışık açılır" (sıcak hale kesitin arkasında yanar). */
export function LightTile({
  href,
  img,
  alt = "",
  className = "",
  imgClassName = "",
  glow = "50% 40%",
  children,
  rounded = "rounded-[22px]",
}: {
  href: string;
  img: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  glow?: string;
  rounded?: string;
  children?: React.ReactNode;
}) {
  return (
    <Link href={href} className={`group block ${className}`}>
      <div className={`relative isolate overflow-hidden ${rounded}`} style={{ background: CUTOUT_BG }}>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{
            background: `radial-gradient(55% 50% at ${glow}, rgba(255,201,128,0.75), rgba(255,214,160,0.25) 45%, rgba(255,230,200,0) 72%)`,
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={640}
          height={427}
          className={`relative h-full w-full object-cover mix-blend-multiply transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${imgClassName}`}
        />
      </div>
      {children}
    </Link>
  );
}

/** Sessiz döngü video; hareket azaltma açıksa yalnız poster. */
export function LoopVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}

/** Satır satır maskeli yükselme (CSS; ilk çizimde başlar, reduce-motion'da yok). */
export function RiseLines({ lines, className = "", delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span className="rise-line block" style={{ animationDelay: `${delay + i * 0.09}s` }}>
            {l}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * Hydration-güvenli "hareket azaltma": ilk render'da (sunucu ve istemci) false,
 * mount sonrası tarayıcının gerçek tercihi. Böylece SSR çıktısı ile istemci eşleşir.
 */
export function useReducedMotionSafe() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? !!pref : false;
}

export function useScrolled(threshold = 24) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return s;
}
