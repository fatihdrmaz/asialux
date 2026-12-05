"use client";

/**
 * Işık düzeneği (imza öğe): LUCA MR 1001 ray spot kesiti + mercekten çıkan sıcak huzme + mercek parlaması.
 * Kutu 3:2; mercek ≈ (%51.5, %53). `flip` yatay aynalar (huzme sola düşer) — Arapçada (RTL) kullanılır.
 * Sıcak ışık yalnız burada ve ürün karolarında (DESIGN.md › The Real Light Rule).
 */
import { useEffect, useState } from "react";
import { motion, type MotionValue } from "framer-motion";
import { useTranslations } from "next-intl";
import { useReducedMotionSafe } from "@/components/motion/hooks";

const BEAM =
  "linear-gradient(180deg, rgb(var(--light) / 0.9) 0%, rgb(var(--light) / 0.5) 28%, rgb(var(--light-soft) / 0.18) 60%, rgb(var(--light-soft) / 0) 88%)";
const LENS = "radial-gradient(circle, #fff 0%, rgb(var(--light-soft) / 0.95) 30%, rgb(var(--light) / 0) 70%)";
const MASK = "radial-gradient(ellipse 50% 50% at 50% 42%, #000 62%, transparent 100%)";

export function LightRig({
  on,
  flip = false,
  onDark = false,
  className = "",
  beamLength = "120%",
  beamWidth = "62%",
  beamScale,
}: {
  on: boolean;
  flip?: boolean;
  /** Koyu zeminde: saydam kesit + ince kontur; açık zeminde beyaz kesit `multiply` ile oturur. */
  onDark?: boolean;
  className?: string;
  beamLength?: string;
  beamWidth?: string;
  beamScale?: MotionValue<number>;
}) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden>
      <div className="relative aspect-[3/2]">
        <motion.div
          className={`absolute top-[53%] ${flip ? "left-[49%]" : "left-[51%]"}`}
          style={{
            width: beamWidth,
            height: beamLength,
            x: "-50%",
            rotate: flip ? 44 : -44,
            transformOrigin: "50% 0%",
            scaleY: beamScale ?? 1,
            filter: "blur(14px)",
            opacity: on ? 1 : 0,
            transition: "opacity 1.2s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="h-full w-full" style={{ background: BEAM, clipPath: "polygon(46% 0%, 54% 0%, 100% 100%, 0% 100%)" }} />
        </motion.div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={onDark ? "/images/light/ray-spot-alpha-1200.webp" : "/images/light/ray-spot-white-1200.webp"}
          alt=""
          width={1200}
          height={800}
          className={`relative h-full w-full object-contain ${onDark ? "[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.35))]" : "mix-blend-multiply"}`}
          style={{ transform: flip ? "scaleX(-1)" : undefined, WebkitMaskImage: MASK, maskImage: MASK }}
        />
        <span
          className={`absolute top-[53%] h-[9%] w-[9%] ${flip ? "left-[48.5%]" : "left-[51.5%]"} -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700`}
          style={{ opacity: on ? 1 : 0, background: LENS }}
        />
      </div>
    </div>
  );
}

/** Işığı `delay` ms sonra kendiliğinden yakar; hareket azaltma açıksa baştan açık. */
export function useLight(delay = 900) {
  const reduce = useReducedMotionSafe();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduce) {
      setOn(true);
      return;
    }
    const id = window.setTimeout(() => setOn(true), delay);
    return () => window.clearTimeout(id);
  }, [reduce, delay]);
  return [on, setOn] as const;
}

/** Işık anahtarı: role="switch"; etiket genişliği iki durumda aynı (CLS yok). */
export function LightSwitch({ on, onChange, dark = false }: { on: boolean; onChange: (v: boolean) => void; dark?: boolean }) {
  const t = useTranslations("home");
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`group inline-flex min-h-11 items-center gap-3 text-[14px] font-medium ${dark ? "text-paper" : "text-ink"}`}
    >
      <span className={`relative h-8 w-14 shrink-0 rounded-full transition-colors duration-500 ${on ? "bg-ink" : "bg-ink-300"}`}>
        <span
          className={`absolute top-1 h-6 w-6 rounded-full transition-[inset-inline-start,background-color,box-shadow] duration-500 ease-out-expo ${
            on ? "start-7 bg-accent shadow-[0_0_16px_3px_rgb(var(--accent)/0.45)]" : "start-1 bg-paper"
          }`}
        />
      </span>
      <span className="inline-flex gap-[0.3em]">
        {t("light")}
        <span className="grid">
          <span className={`[grid-area:1/1] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden={!on}>
            {t("lightOn")}
          </span>
          <span className={`[grid-area:1/1] transition-opacity duration-300 ${on ? "opacity-0" : "opacity-100"}`} aria-hidden={on}>
            {t("lightOff")}
          </span>
        </span>
      </span>
    </button>
  );
}
