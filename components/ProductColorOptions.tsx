"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Numune renkleri: arayüz rengi değil, ürünün fiziksel gövde / ışık rengini temsil eden örnekler.
 * Bu yüzden DESIGN.md paletinin dışında kalmaları bilinçli.
 */
/** Işık sıcaklığına göre yaklaşık renk (görsel swatch) */
const KELVIN_COLORS: Record<number, string> = {
  2700: "#f3d9a6",
  3000: "#f6e5c4",
  4000: "#efece4",
  6500: "#e4ebf3",
};

const BODY_COLORS: Record<string, string> = {
  black: "#1c1a18",
  white: "#ffffff",
  copper: "#b87333",
  gold: "#c9a646",
  silver: "#c4c4c2",
};

interface BodyOption {
  label: string;
  value: "black" | "white" | "copper" | "gold" | "silver" | "ral";
}

interface LightOption {
  label: string;
  kelvin: number;
}

interface ProductColorOptionsProps {
  bodyColorOptions?: BodyOption[];
  lightColorOptions?: LightOption[];
}

function Swatch({
  selected,
  label,
  onClick,
  style,
  className = "",
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className="group flex flex-col items-center gap-2">
      <span
        className={`h-9 w-9 rounded-full ring-1 ring-inset ring-black/10 outline outline-1 outline-offset-[3px] transition-[outline-color] duration-300 ${
          selected ? "outline-ink" : "outline-transparent group-hover:outline-ink-300"
        } ${className}`}
        style={style}
      />
      <span className={`text-label ${selected ? "text-ink" : "text-ink-600"}`}>{label}</span>
    </button>
  );
}

export default function ProductColorOptions({ bodyColorOptions = [], lightColorOptions = [] }: ProductColorOptionsProps) {
  const t = useTranslations("productDetail");
  const [selectedBody, setSelectedBody] = useState<string | null>(null);
  const [selectedLight, setSelectedLight] = useState<string | null>(null);

  if (bodyColorOptions.length === 0 && lightColorOptions.length === 0) return null;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {bodyColorOptions.length > 0 && (
        <div>
          <h2 className="text-label font-medium text-ink-600">{t("bodyColorOptionsTitle")}</h2>
          <div className="mt-4 flex flex-wrap gap-4">
            {bodyColorOptions.map((opt) => (
              <Swatch
                key={opt.value}
                label={opt.label}
                selected={selectedBody === opt.value}
                onClick={() => setSelectedBody(selectedBody === opt.value ? null : opt.value)}
                style={
                  opt.value === "ral"
                    ? { background: "conic-gradient(#1c1a18 0 25%, #c9a646 0 50%, #ffffff 0 75%, #867b6e 0)" }
                    : { backgroundColor: BODY_COLORS[opt.value] }
                }
              />
            ))}
          </div>
        </div>
      )}

      {lightColorOptions.length > 0 && (
        <div>
          <h2 className="text-label font-medium text-ink-600">{t("lightColorOptionsTitle")}</h2>
          <div className="mt-4 flex flex-wrap gap-4">
            {lightColorOptions.map((opt) => (
              <Swatch
                key={opt.kelvin}
                label={opt.label}
                selected={selectedLight === opt.label}
                onClick={() => setSelectedLight(selectedLight === opt.label ? null : opt.label)}
                style={{ backgroundColor: KELVIN_COLORS[opt.kelvin] ?? "#efece4" }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
