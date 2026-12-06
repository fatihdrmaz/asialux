/**
 * Numune renkleri: arayüz rengi değil, ürünün fiziksel gövde / ışık rengini temsil eden örnekler.
 * Bu yüzden DESIGN.md paletinin dışında kalmaları bilinçli.
 */
/** Işık sıcaklığına göre yaklaşık renk */
export const KELVIN_COLORS: Record<number, string> = {
  2700: "#f3d9a6",
  3000: "#f6e5c4",
  4000: "#efece4",
  6500: "#e4ebf3",
};

/** Gövde rengi numunesi ("ral": özel renk; çok renkli dilim) */
export const BODY_COLORS: Record<string, string> = {
  black: "#1c1a18",
  white: "#ffffff",
  copper: "#b87333",
  gold: "#c9a646",
  silver: "#c4c4c2",
};

export const RAL_SWATCH = "conic-gradient(#1c1a18 0 25%, #c9a646 0 50%, #ffffff 0 75%, #867b6e 0)";
