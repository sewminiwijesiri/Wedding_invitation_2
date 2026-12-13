"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import mandalaCornerImg from "../../public/images/mandala2.png";
import { useEnvelopeStage } from "./EnvelopeIntro";
import { useBackgroundMusic } from "./BackgroundMusic";
import { useLanguage } from "./LanguageProvider";
import { ScratchDateCard } from "./ScratchDateCard";

function GuestGreetingPill() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const guestName = searchParams.get("guest")?.trim();

  if (!guestName) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="mb-3 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-ivory-bg/95 border border-gold-border shadow-xs"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold-primary" />
      <span className="font-display text-[9px] tracking-[0.22em] text-gold-deep uppercase">
        {t.hero.dearGuest(guestName)}
      </span>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function WeddingHero() {
  const envelopeStage = useEnvelopeStage();
  const { startMusic } = useBackgroundMusic();
  const { lang, t } = useLanguage();
  const isRevealed = envelopeStage !== "closed";
  const isSinhala = lang === "si";

  return (
    <>
      {/* Opening Portrait Announcement over full-bleed background image */}
      <section
        id="home"
        className="relative min-h-svh px-6 pt-[54svh] pb-10 overflow-hidden flex flex-col items-center justify-between gap-5 text-center"
      >

        {/* Soft luminous mist at top & lower half so faces and bouquet stay clear while lower title reads crisply */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ivory-bg/70 via-ivory-bg/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[54svh] bg-gradient-to-t from-ivory-bg/95 via-ivory-bg/75 to-transparent"
        />

        <div className="relative z-10 w-full flex flex-col items-center">
          <Suspense fallback={null}>
            <GuestGreetingPill />
          </Suspense>

          <motion.p
            custom={0.35}
            initial="hidden"
            animate={isRevealed ? "visible" : "hidden"}
            variants={fadeUp}
            className="font-display text-[9px] tracking-[0.32em] text-gold-deep uppercase"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16, scale: 0.96, filter: "blur(4px)" }}
            animate={
              isRevealed
                ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, y: 16, scale: 0.96, filter: "blur(4px)" }
            }
            transition={{ duration: 1.05, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`font-script text-gold-foil px-3 pt-3 pb-2 -mt-1 drop-shadow-[0_1px_10px_rgba(252,249,242,0.95)] ${
              isSinhala
                ? "text-[2.35rem] leading-[1.32]"
                : "text-[3.25rem] leading-[1.18]"
            }`}
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 10,
              letterSpacing: isSinhala ? "0.01em" : "0.2em",
            }}
            animate={
              isRevealed
                ? {
                    opacity: 1,
                    y: 0,
                    letterSpacing: isSinhala ? "0.01em" : "0.28em",
                  }
                : {
                    opacity: 0,
                    y: 10,
                    letterSpacing: isSinhala ? "0.01em" : "0.2em",
                  }
            }
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 font-display text-[11px] text-ink-primary uppercase"
          >
            {t.hero.coupleNames}
          </motion.p>
        </div>

        <div className="relative z-10 w-full flex flex-col items-center mt-auto">
          <motion.a
            href="#invitation-details"
            onClick={startMusic}
            initial={{ opacity: 0, y: 12 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 1.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-col items-center gap-1.5 group pt-1"
          >
            <div className="flex items-center gap-3 w-56">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-px flex-1 origin-right bg-gradient-to-r from-transparent to-gold-primary/65 group-hover:to-gold-deep transition-colors"
              />
              <span className="font-display text-[9px] tracking-[0.28em] text-gold-deep uppercase whitespace-nowrap">
                {t.hero.openInvitation}
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-px flex-1 origin-left bg-gradient-to-l from-transparent to-gold-primary/65 group-hover:to-gold-deep transition-colors"
              />
            </div>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 text-gold-primary group-hover:text-gold-deep transition-colors" />
            </motion.div>
          </motion.a>
        </div>
      </section>

      {/* Main Wedding Invitation Details (Editorial Screen 1 Layout) */}
      <section
        id="invitation-details"
        className="relative px-6 py-16 bg-ivory-bg/72 backdrop-blur-[1px] border-t border-gold-border/50 overflow-hidden flex flex-col items-center text-center"
      >
        {/* Subtle top-left corner mandala matching the gold stationery aesthetic */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 0.42, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none absolute top-0 left-0 w-36 sm:w-40 aspect-square mix-blend-multiply z-0"
        >
          <Image
            src={mandalaCornerImg}
            alt=""
            sizes="160px"
            className="w-full h-full object-contain"
          />
        </motion.div>

        <div className="relative z-10 w-full flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[9px] tracking-[0.3em] text-ink-secondary uppercase"
          >
            {t.hero.togetherWithFamilies}
          </motion.p>

          {/* Tall Editorial Names Lockup with Flowing Script Ampersand */}
          <div className="my-5 flex flex-col items-center select-none">
            <motion.h2
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`font-serif font-normal tracking-[0.14em] text-ink-primary uppercase leading-none ${
                isSinhala ? "text-[2.25rem]" : "text-[2.85rem]"
              }`}
            >
              {t.hero.brideName}
            </motion.h2>
            <motion.span
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`font-script text-gold-deep z-10 ${
                isSinhala ? "text-[1.45rem] my-1.5" : "text-[2.35rem] -my-2"
              }`}
            >
              {t.hero.ampersand}
            </motion.span>
            <motion.p
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`font-serif font-normal tracking-[0.14em] text-ink-primary uppercase leading-none ${
                isSinhala ? "text-[2.25rem]" : "text-[2.85rem]"
              }`}
            >
              {t.hero.groomName}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="max-w-[300px] text-[14px] text-ink-secondary italic leading-relaxed"
          >
            {t.hero.inviteBody}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-16 h-px bg-gold-primary/45 my-6 origin-center"
          />

          {/* Scratch-Off Date & Hairline Ceremony Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="w-full space-y-5"
          >
            <ScratchDateCard />

            <div className="grid grid-cols-2 items-center gap-4 max-w-[300px] mx-auto pt-1">
              <div className="border-y border-ink-primary/25 py-2 text-center font-display text-[9px] tracking-[0.2em] text-ink-secondary uppercase">
                {t.hero.poruwaTimeBadge}
              </div>
              <div className="border-y border-ink-primary/25 py-2 text-center font-display text-[9px] tracking-[0.2em] text-ink-secondary uppercase">
                {t.hero.eventHoursBadge}
              </div>
            </div>

            <div className="pt-1 flex flex-col items-center gap-0.5">
              <p className="inline-flex items-center gap-1.5 font-display text-xs tracking-[0.22em] text-ink-primary uppercase">
                <MapPin className="w-3.5 h-3.5 text-gold-deep" />
                {t.hero.venueShort}
              </p>
            </div>
          </motion.div>

          {/* Minimalist Editorial Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 w-full max-w-[280px] flex flex-col gap-2.5"
          >
            <motion.a
              href="#rsvp"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.985 }}
              className="btn-gold-stationery block w-full text-center px-6 py-3 font-display text-[10px] tracking-[0.24em] uppercase"
            >
              {t.hero.confirmRsvpBtn}
            </motion.a>
          </motion.div>

          {/* Scroll cue */}
          <a
            href="#countdown"
            aria-label={t.hero.exploreCue}
            className="mt-7 flex flex-col items-center gap-0.5 text-ink-muted hover:text-gold-deep transition-colors"
          >
            <span className="font-display text-[9px] tracking-[0.26em] uppercase">
              {t.hero.exploreCue}
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 text-gold-primary" />
            </motion.div>
          </a>
        </div>
      </section>
    </>
  );
}
