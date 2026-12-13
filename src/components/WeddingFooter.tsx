"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Globe, Lock, Phone } from "lucide-react";
import mandalaCornerImg from "../../public/images/mandala2.png";
import { AdminPortalModal } from "./AdminPortalModal";
import { useLanguage } from "./LanguageProvider";

function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .5.4l.7 1.6c.1.2.1.4 0 .5l-.4.5c-.1.1-.2.3-.1.5.2.4.7 1.1 1.4 1.8.8.7 1.4 1 1.8 1.2.2.1.4 0 .5-.1l.6-.7c.2-.2.3-.2.6-.1l1.5.7c.2.1.4.2.4.4v.5c0 .5-.4 1-.9 1.2-.5.2-1.2.3-2.3-.1a8.6 8.6 0 0 1-3-1.9 8.7 8.7 0 0 1-2-2.9c-.4-1.1-.3-1.8-.1-2.3.1-.3.4-.6.8-.7z" />
    </svg>
  );
}

export function WeddingFooter() {
  const { lang, t } = useLanguage();
  const isSinhala = lang === "si";
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <>
      <footer className="relative pt-14 pb-10 px-4 bg-gradient-to-b from-ivory-bg/70 to-ivory-surface/90 backdrop-blur-[1px] border-t border-gold-border/60 text-center overflow-hidden">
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
            className={`font-script text-gold-foil px-3 py-1.5 leading-snug ${isSinhala ? "text-[1.85rem]" : "text-[2.6rem]"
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

          {/* Studio Credit & Contact Links */}
          <div className="w-full max-w-[300px] pt-4 mt-2 border-t border-gold-border/55 flex flex-col items-center gap-2.5">
            <p className="font-display text-[9px] tracking-[0.2em] text-ink-muted uppercase">
              Designed &amp; Developed by{" "}
              <a
                href="https://www.sevoralab.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-deep hover:underline underline-offset-4 transition-colors"
              >
                Sevora Labs
              </a>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="tel:+94725765890"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory-card/80 border border-gold-border/80 font-display text-[9px] tracking-[0.16em] text-ink-secondary hover:text-gold-deep hover:border-gold-primary/70 transition-colors"
              >
                <Phone className="w-3 h-3 text-gold-deep" />
                72 576 5890
              </a>

              <a
                href="https://www.sevoralab.studio/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sevora Labs Website"
                title="sevoralab.studio"
                className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-ivory-card/80 border border-gold-border/80 text-ink-secondary hover:text-gold-deep hover:border-gold-primary/70 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.facebook.com/people/Sevora-Lab/61590719459147/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sevora Labs on Facebook"
                title="Facebook"
                className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-ivory-card/80 border border-gold-border/80 text-ink-secondary hover:text-gold-deep hover:border-gold-primary/70 transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.instagram.com/sevoralab/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sevora Labs on Instagram"
                title="Instagram"
                className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-ivory-card/80 border border-gold-border/80 text-ink-secondary hover:text-gold-deep hover:border-gold-primary/70 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://api.whatsapp.com/send/?phone=94705765890&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Sevora Labs on WhatsApp"
                title="WhatsApp"
                className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-ivory-card/80 border border-gold-border/80 text-ink-secondary hover:text-gold-deep hover:border-gold-primary/70 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </footer>

      <AdminPortalModal open={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
