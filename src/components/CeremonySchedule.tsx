"use client";

import React from "react";
import { motion } from "motion/react";
import { Clock, Utensils, Camera, HeartHandshake } from "lucide-react";
import { ScheduleEntry } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";

function WeddingRingsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9.2" cy="14.2" r="5.2" />
      <circle cx="14.8" cy="14.2" r="5.2" />
      <path d="M12 6.8 C12 6.8 9.6 5.2 9.6 3.7 C9.6 2.9 10.2 2.3 11 2.3 C11.5 2.3 11.8 2.6 12 3 C12.2 2.6 12.5 2.3 13 2.3 C13.8 2.3 14.4 2.9 14.4 3.7 C14.4 5.2 12 6.8 12 6.8 Z" />
    </svg>
  );
}

const ICON_MAP: Record<
  ScheduleEntry["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  clock: Clock,
  rings: WeddingRingsIcon,
  camera: Camera,
  utensils: Utensils,
  farewell: HeartHandshake,
};

function HeartRule() {
  return (
    <div className="flex items-center gap-1.5 w-full max-w-[130px] my-1.5">
      <span className="h-px flex-1 bg-ink-primary/35" />
      <svg
        viewBox="0 0 12 12"
        className="w-2.5 h-2.5 text-gold-deep shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M6 10.2 C6 10.2 1.4 7.2 1.4 4.1 C1.4 2.6 2.5 1.6 3.8 1.6 C4.7 1.6 5.5 2.1 6 2.9 C6.5 2.1 7.3 1.6 8.2 1.6 C9.5 1.6 10.6 2.6 10.6 4.1 C10.6 7.2 6 10.2 6 10.2 Z" />
      </svg>
      <span className="h-px flex-1 bg-ink-primary/35" />
    </div>
  );
}

export function CeremonySchedule() {
  const { lang, t } = useLanguage();
  const isSinhala = lang === "si";

  return (
    <section
      id="schedule"
      className="relative py-16 px-4 bg-ivory-bg/72 backdrop-blur-[1px] overflow-hidden"
    >
      {/* Header matching "The PROGRAM" staggered lockup */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="text-center flex flex-col items-center"
      >
        <p className="font-display text-[9px] tracking-[0.28em] text-gold-deep uppercase">
          {t.schedule.eyebrow}
        </p>
        <div className="mt-2 inline-flex flex-col items-center">
          <span
            className={`font-script text-gold-deep leading-none z-10 ${
              isSinhala ? "text-[1.45rem] mb-1" : "text-[3.1rem] -mb-3 -ml-28"
            }`}
          >
            {t.schedule.scriptPrefix}
          </span>
          <h2
            className={`font-serif tracking-[0.14em] text-ink-primary uppercase font-normal leading-none ${
              isSinhala ? "text-[1.85rem]" : "text-[2.15rem]"
            }`}
          >
            {t.schedule.heading}
          </h2>
        </div>
        <p className="mt-3 text-sm text-ink-secondary italic">
          {t.schedule.subtitle}
        </p>
      </motion.div>

      {/* Centered vertical alternating timeline */}
      <div className="relative mt-10 py-3">
        {/* Continuous center vertical axis */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-ink-primary/45 origin-top"
        />

        <div className="space-y-8">
          {t.schedule.items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            const isLeftText = idx % 2 === 0;

            const detailsBlock = (
              <div
                className={`flex flex-col ${
                  isLeftText ? "items-end text-right pr-2" : "items-start text-left pl-2"
                }`}
              >
                <span className="font-serif text-[1.15rem] text-ink-primary tabular-nums leading-none tracking-[0.04em]">
                  {item.time}
                </span>

                <HeartRule />

                <h3 className="font-serif text-[11px] tracking-[0.15em] text-ink-primary uppercase leading-snug font-medium">
                  {item.title}
                </h3>

                <p className="mt-0.5 text-[11px] text-ink-secondary italic leading-snug">
                  {item.subtitle}
                </p>

                {item.highlight && (
                  <span className="mt-1.5 px-2 py-0.5 rounded-full bg-gold-primary/15 border border-gold-primary/40 font-display text-[7px] tracking-[0.18em] text-gold-deep uppercase">
                    {t.schedule.highlightBadge}
                  </span>
                )}
              </div>
            );

            const iconBlock = (
              <div
                className={`flex items-center ${
                  isLeftText ? "justify-start pl-3" : "justify-end pr-3"
                }`}
              >
                <motion.div
                  animate={item.highlight ? { scale: [1, 1.1, 1] } : undefined}
                  transition={
                    item.highlight
                      ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
                      : undefined
                  }
                  className={
                    item.highlight
                      ? "text-gold-deep"
                      : "text-ink-primary/75"
                  }
                >
                  <Icon className="w-8 h-8 stroke-[1.25]" />
                </motion.div>
              </div>
            );

            return (
              <div
                key={item.time}
                className="relative grid grid-cols-[1fr_28px_1fr] items-center"
              >
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="min-w-0"
                >
                  {isLeftText ? detailsBlock : iconBlock}
                </motion.div>

                {/* Center timeline node dot */}
                <div className="relative flex items-center justify-center z-10">
                  {item.highlight && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.55, 0, 0.55] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute w-4 h-4 rounded-full bg-gold-primary/40"
                    />
                  )}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.08 + 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative rounded-full ${
                      item.highlight
                        ? "w-4 h-4 bg-gold-deep ring-4 ring-gold-primary/25"
                        : "w-3.5 h-3.5 bg-ink-primary"
                    }`}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="min-w-0"
                >
                  {isLeftText ? iconBlock : detailsBlock}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
