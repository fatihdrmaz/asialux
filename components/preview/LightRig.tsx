"use client";

/**
 * Ray spot ışık düzeneği: kesit görsel (LUCA MR 1001) + mercekten çıkan sıcak huzme + mercek parlaması.
 * `flip` ile yatay aynalanır (huzme sola düşer). Kutu 3:2; mercek ≈ (%51.5, %53).
 */
import { motion, type MotionValue } from "framer-motion";


export function LightRig({
  on,
  flip = false,
  className = "",
  beamLength = "120%",
  beamWidth = "62%",
  beamScale,
  onDark = false,
}: {
  onDark?: boolean;
  on: boolean;
  flip?: boolean;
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
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,193,104,0.9) 0%, rgba(255,203,128,0.5) 28%, rgba(255,214,160,0.18) 60%, rgba(255,226,190,0) 88%)",
              clipPath: "polygon(46% 0%, 54% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </motion.div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={onDark ? "/images/preview/ray-spot-alpha-1200.webp" : "/images/preview/ray-spot-white-1200.webp"}
          alt=""
          width={1200}
          height={800}
          className={`relative h-full w-full object-contain ${onDark ? "[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.35))]" : "mix-blend-multiply"}`}
          style={{
            transform: flip ? "scaleX(-1)" : undefined,
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 42%, #000 62%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 50% 50% at 50% 42%, #000 62%, transparent 100%)",
          }}
        />
        <span
          className={`absolute top-[53%] h-[9%] w-[9%] ${flip ? "left-[48.5%]" : "left-[51.5%]"} -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700`}
          style={{
            opacity: on ? 1 : 0,
            background: "radial-gradient(circle, #fff 0%, rgba(255,236,200,0.95) 30%, rgba(255,214,150,0) 70%)",
          }}
        />
      </div>
    </div>
  );
}

export function LightSwitch({ on, onChange, dark = false }: { on: boolean; onChange: (v: boolean) => void; dark?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`group inline-flex items-center gap-3 text-[14px] font-medium ${dark ? "text-white" : "text-[#0f1115]"}`}
    >
      <span className={`relative h-8 w-14 rounded-full transition-colors duration-500 ${on ? "bg-[#0f1115]" : "bg-[#c9ccd2]"}`}>
        <span
          className={`absolute top-1 h-6 w-6 rounded-full transition-[inset-inline-start,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            on ? "start-7 bg-[#019ee2] shadow-[0_0_16px_3px_rgba(1,158,226,0.45)]" : "start-1 bg-white"
          }`}
        />
      </span>
      <span className="inline-flex gap-[0.3em]">
        Işık
        {/* genişlik iki durumda da aynı kalsın (CLS yok) */}
        <span className="grid">
          <span className={`[grid-area:1/1] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden={!on}>
            açık
          </span>
          <span className={`[grid-area:1/1] transition-opacity duration-300 ${on ? "opacity-0" : "opacity-100"}`} aria-hidden={on}>
            kapalı
          </span>
        </span>
      </span>
    </button>
  );
}
