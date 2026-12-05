"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "./hooks";

/**
 * Sessiz döngü video; hareket azaltma açıksa yalnız poster. Dekoratif (aria-hidden).
 * `playing=false` ile durur (WCAG 2.2.2: kendiliğinden oynayan hareketli içerik durdurulabilmeli).
 */
export default function LoopVideo({ src, poster, className = "", playing = true }: { src: string; poster: string; className?: string; playing?: boolean }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce || !playing) v.pause();
    else v.play().catch(() => {});
  }, [reduce, playing]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden />;
}
