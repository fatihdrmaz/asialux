"use client";

import { useRef } from "react";
import { preload } from "react-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type PhotoProps = {
  /** public/images/spaces/<name>-{800,1400}.webp */
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  /** Kaydırmaya bağlı yavaş parallax (yüzde olarak toplam kayma) */
  parallax?: number;
  className?: string;
  imgClassName?: string;
  /** Çerçeve oranını fotoğraftan farklı yapmak için (ör. "21 / 9"); hotspot kullanılan yerlerde verilmez. */
  frame?: string;
  children?: React.ReactNode;
};

/**
 * Optimize edilmiş WebP fotoğraf (srcset 800/1400).
 * Kutu, fotoğrafın kendi oranını korur (CLS yok, hotspot konumları her genişlikte doğru).
 * Parallax yalnız hareket azaltma kapalıyken; fotoğraf kutudan biraz büyük ölçeklenir, kenar boşluğu oluşmaz.
 */
export default function Photo({
  name,
  alt,
  width,
  height,
  sizes = "100vw",
  priority = false,
  parallax = 0,
  className = "",
  imgClassName = "",
  frame,
  children,
}: PhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const active = parallax > 0 && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  const src = `/images/spaces/${name}-1400.webp`;
  const srcSet = `/images/spaces/${name}-800.webp 800w, /images/spaces/${name}-1400.webp ${width}w`;
  if (priority) {
    // LCP görseli: <head> içinde erken yükleme
    preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" } as Parameters<typeof preload>[1]);
  }

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-stone-200 ${className}`}
      style={{ aspectRatio: frame ?? `${width} / ${height}` }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // eslint-disable-next-line react/no-unknown-property
        fetchPriority={priority ? "high" : "auto"}
        style={active ? { y, scale: 1 + (parallax * 2.2) / 100 } : undefined}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}
