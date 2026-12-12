"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import mandalaCornerImg from "../../public/images/mandala2.png";
import { AdminPortalModal } from "./AdminPortalModal";
import { useLanguage } from "./LanguageProvider";

export function WeddingFooter() {
  const { lang, t } = useLanguage();
  const isSinhala = lang === "si";
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <>
      <footer className="relative py-14 px-4 bg-gradient-to-b from-ivory-bg/70 to-ivory-surface/90 backdrop-blur-[1px] border-t border-gold-border/60 text-center overflow-hidden">
        {/* Matching bottom-right corner mandala */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 0.45, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none absolute bottom-0 right-0 w-36 sm:w-40 aspect-square rotate-180 mix-blend-multiply z-0"
        >
          <Image
            src={mandalaCornerImg}
            alt=""
            sizes="160px"
            className="w-full h-full object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative z-10 flex flex-col items-center space-y-3"
        >
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-2 w-28 mx-auto origin-center"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-primary/70" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-primary/80" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-primary/70" />
          </motion.div>
          <p
            className={`font-script text-gold-foil px-3 py-1.5 leading-snug ${
              isSinhala ? "text-[1.85rem]" : "text-[2.6rem]"
            }`}
          >
            {t.footer.coupleNames}
          </p>
          <p className="font-display text-[10px] tracking-[0.24em] text-ink-secondary uppercase">
            {t.footer.datePlace}
          </p>
          <p className="text-xs text-ink-muted italic max-w-[280px]">
            {t.footer.closing}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              aria-label={t.admin.lockAria}
              title={t.admin.lockAria}
              className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-ivory-card/75 border border-gold-border/75 text-ink-muted hover:text-gold-deep hover:border-gold-primary/65 transition-all cursor-pointer active:scale-95"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </footer>

      <AdminPortalModal open={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
