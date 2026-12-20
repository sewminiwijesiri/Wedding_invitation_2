"use client";

import React from "react";
import { motion } from "motion/react";
import { Navigation } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Hotel+Suisse+Kandy+Sri+Lanka";

export function VenueSection() {
  const { lang, t } = useLanguage();
  const isSinhala = lang === "si";

  return (
    <section
      id="venue"
      className="relative py-16 px-6 bg-ivory-bg/64 backdrop-blur-[1px] border-y border-gold-border/50 overflow-hidden text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="flex flex-col items-center"
      >
        <p className="font-display text-[9px] tracking-[0.28em] text-gold-deep uppercase">
          {t.venue.eyebrow}
        </p>
        <div className="mt-2 flex flex-col items-center">
          <span
            className={`font-script text-gold-deep leading-none z-10 ${
              isSinhala ? "text-[1.4rem] mb-1" : "text-[2.3rem] -mb-2"
            }`}
          >
            {t.venue.scriptPrefix}
          </span>
          <h2
            className={`font-serif tracking-[0.16em] text-ink-primary uppercase font-normal ${
              isSinhala ? "text-[1.9rem]" : "text-[2.25rem]"
            }`}
          >
            {t.venue.heading}
          </h2>
        </div>
      </motion.div>

      {/* Centered rounded-square map vignette (Screen 3 style) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mt-7 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-64 h-64 rounded-[28px] overflow-hidden isolate bg-ivory-surface border border-gold-border shadow-[0_16px_38px_-18px_rgba(78,63,38,0.22)]"
        >
          <iframe
            title="Hotel Suisse, Kandy Location Map"
            src="https://maps.google.com/maps?q=Hotel+Suisse+Kandy+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="256"
            height="256"
            className="absolute inset-0 block w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] bg-[#8c6f3e]/[0.06] mix-blend-multiply"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-7 space-y-2 max-w-[300px]"
        >
          <h3 className="font-serif text-lg tracking-[0.14em] text-ink-primary uppercase">
            {t.venue.hotelName}
          </h3>
          <p className="font-display text-[9px] tracking-[0.2em] text-ink-secondary uppercase leading-relaxed">
            {t.venue.address}
          </p>
          <p className="text-sm text-ink-secondary italic">
            {t.venue.tagline}
          </p>
          <div className="pt-1 text-xs text-ink-muted space-y-0.5">
            <p>{t.venue.timing}</p>
            <p className="italic">{t.venue.seatingNote}</p>
          </div>
        </motion.div>

        <div className="mt-6">
          <motion.a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ivory-stationery inline-flex items-center justify-center gap-2 px-7 py-2.5 font-display text-[10px] tracking-[0.22em] uppercase"
          >
            <Navigation className="w-3.5 h-3.5 text-gold-deep" />
            {t.venue.mapsButton}
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
