"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import mandalaImg from "../../public/images/mandala.png";
import { useLanguage } from "./LanguageProvider";

const TARGET_DATE = new Date("2027-01-20T09:15:00+05:30").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(nowMs: number): TimeLeft {
  const diff = Math.max(0, TARGET_DATE - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function subscribeSeconds(callback: () => void) {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
}

function getClientSecond() {
  return Math.floor(Date.now() / 1000);
}

function getServerSecond() {
  return null;
}

export function CountdownSection() {
  const { t } = useLanguage();
  const currentSecond = useSyncExternalStore(
    subscribeSeconds,
    getClientSecond,
    getServerSecond
  );

  const timeLeft =
    currentSecond !== null ? calculateTimeLeft(currentSecond * 1000) : null;

  const units = [
    { label: t.countdown.units.days, value: timeLeft ? String(timeLeft.days) : "--" },
    {
      label: t.countdown.units.hours,
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
    },
    {
      label: t.countdown.units.mins,
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
    },
    {
      label: t.countdown.units.secs,
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <section
      id="countdown"
      className="relative py-16 px-5 overflow-hidden bg-ivory-bg/64 backdrop-blur-[1px] border-y border-gold-border/50"
    >
      {/* Soft rotating mandala watermark behind the countdown */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 opacity-[0.11] mix-blend-multiply z-0"
      >
        <Image
          src={mandalaImg}
          alt=""
          sizes="256px"
          className="w-full h-full object-contain"
        />
      </motion.div>

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
        >
          <p className="font-display text-[9px] tracking-[0.28em] text-gold-deep uppercase">
            {t.countdown.eyebrow}
          </p>
          <div className="mt-2 flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-script text-[2.25rem] text-gold-deep leading-none -mb-2 z-10"
            >
              {t.countdown.scriptPrefix}
            </motion.span>
            <h2 className="font-serif text-[2rem] tracking-[0.12em] text-ink-primary uppercase font-normal">
              {t.countdown.heading}
            </h2>
          </div>
        </motion.div>

        {/* Colon-separated editorial countdown (Screen 2 style) */}
        <div className="mt-8 mb-7 flex items-start justify-center gap-2 sm:gap-3">
          {units.map((unit, index) => (
            <React.Fragment key={unit.label}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.6,
                  delay: 0.08 * index,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center min-w-[54px]"
              >
                <div className="relative h-[2.45rem] flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="font-serif text-[2.35rem] font-normal text-ink-primary tabular-nums leading-none"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="mt-2 font-display text-[8px] tracking-[0.22em] text-ink-secondary uppercase">
                  {unit.label}
                </span>
              </motion.div>
              {index < units.length - 1 && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.35, 0.9, 0.35] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="font-serif text-[2rem] text-ink-secondary leading-none pt-0.5"
                >
                  :
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="text-sm text-ink-secondary italic"
        >
          {t.countdown.subtitle}
        </motion.p>
      </div>
    </section>
  );
}
