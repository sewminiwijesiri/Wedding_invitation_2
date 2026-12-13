"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "./LanguageProvider";

const REVEAL_THRESHOLD = 0.42;

const REVEAL_SPARKLES = [
  { x: -96, y: -32, size: 6, delay: 0 },
  { x: -64, y: 36, size: 5, delay: 0.06 },
  { x: -24, y: -44, size: 7, delay: 0.04 },
  { x: 28, y: -42, size: 6, delay: 0.08 },
  { x: 76, y: -28, size: 5, delay: 0.03 },
  { x: 96, y: 24, size: 6, delay: 0.1 },
  { x: 42, y: 40, size: 5, delay: 0.05 },
  { x: -42, y: -14, size: 4, delay: 0.12 },
];

function drawFoilOverlay(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  foilTitle: string,
  foilSubtitle: string,
  isSinhala: boolean
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, width, height);

  // Rich champagne-gold foil base gradient
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, "#d7be86");
  baseGrad.addColorStop(0.28, "#efe1bd");
  baseGrad.addColorStop(0.55, "#c5a769");
  baseGrad.addColorStop(0.82, "#e8d5a6");
  baseGrad.addColorStop(1, "#b49456");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal brushed metallic sheen
  ctx.save();
  for (let i = -height; i < width + height; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height * 0.65, height);
    ctx.strokeStyle =
      (i / 14) % 2 === 0
        ? "rgba(255, 253, 248, 0.14)"
        : "rgba(140, 111, 62, 0.08)";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();

  // Fine metallic foil grain
  for (let i = 0; i < 160; i++) {
    const px = ((i * 73 + 19) % 997) / 997 * width;
    const py = ((i * 137 + 43) % 991) / 991 * height;
    const r = (i % 3) * 0.4 + 0.5;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 253, 248, 0.35)" : "rgba(122, 95, 48, 0.18)";
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Prompt typography directly on the foil so it scratches away cleanly
  const cx = width / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#533f1d";
  ctx.font = isSinhala
    ? '600 11.5px "Noto Serif Sinhala", Georgia, serif'
    : '600 10px "Cinzel", Georgia, serif';
  ctx.fillText(foilTitle, cx, height / 2 - 8);

  ctx.fillStyle = "rgba(83, 63, 29, 0.78)";
  ctx.font = isSinhala
    ? '12.5px "Noto Serif Sinhala", Georgia, serif'
    : 'italic 12.5px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(foilSubtitle, cx, height / 2 + 10);
}

export function ScratchDateCard() {
  const { lang, t } = useLanguage();
  const isSinhala = lang === "si";
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef<{ width: number; height: number; lang: string }>({
    width: 0,
    height: 0,
    lang: "",
  });
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckRef = useRef(0);
  const revealedRef = useRef(false);

  const [canvasReady, setCanvasReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const initializeCanvas = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || revealedRef.current) return;

    const width = Math.round(container.clientWidth);
    const height = Math.round(container.clientHeight);
    if (width <= 0 || height <= 0) return;

    if (
      sizeRef.current.width === width &&
      sizeRef.current.height === height &&
      sizeRef.current.lang === lang
    ) {
      return;
    }

    sizeRef.current = { width, height, lang };
    drawFoilOverlay(
      canvas,
      width,
      height,
      t.scratchCard.foilTitle,
      t.scratchCard.foilSubtitle,
      isSinhala
    );
    setCanvasReady(true);
  }, [isSinhala, lang, t.scratchCard.foilSubtitle, t.scratchCard.foilTitle]);

  useEffect(() => {
    let active = true;
    initializeCanvas();

    // Redraw once custom Google Fonts finish loading so Cinzel/Cormorant/Sinhala render crisply
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active || revealedRef.current) return;
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;
        const width = Math.round(container.clientWidth);
        const height = Math.round(container.clientHeight);
        if (width > 0 && height > 0) {
          drawFoilOverlay(
            canvas,
            width,
            height,
            t.scratchCard.foilTitle,
            t.scratchCard.foilSubtitle,
            isSinhala
          );
        }
      });
    }

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      return () => {
        active = false;
      };
    }

    const observer = new ResizeObserver(() => {
      initializeCanvas();
    });
    observer.observe(container);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [initializeCanvas, isSinhala, t.scratchCard.foilSubtitle, t.scratchCard.foilTitle]);

  const checkRevealProgress = useCallback((force = false) => {
    if (revealedRef.current) return;
    const now = performance.now();
    if (!force && now - lastCheckRef.current < 110) return;
    lastCheckRef.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let total = 0;
    let cleared = 0;
    const step = 16;

    for (let i = 3; i < data.length; i += 4 * step) {
      total++;
      if (data[i] < 40) {
        cleared++;
      }
    }

    if (total > 0 && cleared / total >= REVEAL_THRESHOLD) {
      revealedRef.current = true;
      setRevealed(true);
    }
  }, []);

  function getLocalPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const layoutWidth = sizeRef.current.width || rect.width;
    const layoutHeight = sizeRef.current.height || rect.height;
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * layoutWidth,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * layoutHeight,
    };
  }

  function scratchTo(x: number, y: number) {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 38;

    const last = lastPointRef.current;
    if (last) {
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, 19, 0, Math.PI * 2);
    ctx.fill();

    lastPointRef.current = { x, y };
    checkRevealProgress(false);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchTo(pt.x, pt.y);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current || revealedRef.current) return;
    const pt = getLocalPoint(e);
    scratchTo(pt.x, pt.y);
  }

  function handlePointerEnd(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    checkRevealProgress(true);
  }

  function handleKeyboardReveal(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      revealedRef.current = true;
      setRevealed(true);
    }
  }

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Celebratory champagne-gold sparkle burst when the wedding date is revealed */}
      {revealed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-20"
        >
          {REVEAL_SPARKLES.map((spark, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0, rotate: 0 }}
              animate={{
                opacity: [0, 1, 0.85, 0],
                x: spark.x,
                y: spark.y,
                scale: [0.4, 1.15, 0.3],
                rotate: 90,
              }}
              transition={{
                duration: 1.05,
                delay: spark.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ width: spark.size, height: spark.size }}
              className="absolute rotate-45 bg-gold-primary shadow-[0_0_8px_rgba(198,172,116,0.9)]"
            />
          ))}
        </div>
      )}

      <div
        ref={containerRef}
        tabIndex={revealed ? -1 : 0}
        role={revealed ? undefined : "button"}
        aria-label={
          revealed
            ? t.scratchCard.ariaRevealed
            : t.scratchCard.ariaUnrevealed
        }
        onKeyDown={handleKeyboardReveal}
        className={`relative w-full max-w-[276px] mx-auto rounded-xl overflow-hidden select-none transition-all duration-500 ${
          revealed ? "bg-transparent" : "bg-ivory-bg/75"
        }`}
      >
        {/* Underlying Editorial Date Lockup */}
        <motion.div
          animate={{ scale: revealed ? [0.98, 1.02, 1] : 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 transition-opacity duration-200 ${
            canvasReady || revealed ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-right font-display text-[11px] tracking-[0.22em] text-ink-secondary">
            {t.scratchCard.month}
          </span>
          <div className="px-4 py-1 border-x border-gold-primary/45 text-center">
            <div className="font-serif text-4xl font-medium text-ink-primary leading-none">
              {t.scratchCard.day}
            </div>
            <div className="mt-1 font-display text-[8.5px] tracking-[0.22em] text-gold-deep uppercase">
              {t.scratchCard.weekday}
            </div>
          </div>
          <span className="text-left font-display text-[11px] tracking-[0.22em] text-ink-secondary">
            {t.scratchCard.year}
          </span>
        </motion.div>

        {/* Fallback gold cover before canvas first paint */}
        {!canvasReady && !revealed && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#dfc895] via-[#c5a769] to-[#b49456]"
          />
        )}

        {/* Interactive Gold-Foil Scratch Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            revealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        {/* Ambient foil light shimmer sweep before scratching */}
        {!revealed && (
          <motion.div
            aria-hidden="true"
            initial={{ x: "-130%" }}
            animate={{ x: ["-130%", "230%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 3.4,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />
        )}
      </div>

      {/* Subtle status cue */}
      <motion.p
        key={revealed ? "revealed" : "unrevealed"}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-ink-muted italic"
      >
        {revealed ? (
          <span>{t.scratchCard.hintRevealed}</span>
        ) : (
          <span>{t.scratchCard.hintUnrevealed}</span>
        )}
      </motion.p>
    </div>
  );
}
