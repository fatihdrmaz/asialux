"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "./hooks";

/** Sessiz döngü video; hareket azaltma açıksa yalnız poster. Dekoratif (aria-hidden). */
export default function LoopVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden />;
}
