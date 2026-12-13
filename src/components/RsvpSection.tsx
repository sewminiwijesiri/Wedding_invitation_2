"use client";

import React, { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Phone, Send, Wine } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface RsvpSubmission {
  id?: number;
  updateToken?: string;
  fullName: string;
  attending: "yes" | "no";
  liquorCount: number;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = "ayesha_manuja_rsvp_v1";
const rsvpListeners = new Set<() => void>();

function subscribeRsvpStore(callback: () => void) {
  rsvpListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    rsvpListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getRsvpSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerRsvpSnapshot(): string | null {
  return null;
}

function notifyRsvpStore() {
  rsvpListeners.forEach((cb) => cb());
}

export function RsvpSection() {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [liquorCount, setLiquorCount] = useState(0);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);
  const [editingRecord, setEditingRecord] = useState<RsvpSubmission | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const rawSaved = useSyncExternalStore(
    subscribeRsvpStore,
    getRsvpSnapshot,
    getServerRsvpSnapshot
  );

  let savedRsvp: RsvpSubmission | null = null;
  if (rawSaved && !editing) {
    try {
      savedRsvp = JSON.parse(rawSaved) as RsvpSubmission;
    } catch {
      savedRsvp = null;
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    const resolvedLiquor = attending === "yes" ? liquorCount : 0;

    const record: RsvpSubmission = {
      fullName: fullName.trim(),
      attending,
      liquorCount: resolvedLiquor,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    };

    try {
      const isUpdating = editingRecord !== null;
      const requestBody = {
        ...record,
        ...(editingRecord?.id && editingRecord?.updateToken
          ? {
              id: editingRecord.id,
              updateToken: editingRecord.updateToken,
            }
          : isUpdating
            ? {
                previousRecord: {
                  fullName: editingRecord.fullName,
                  attending: editingRecord.attending,
                  message: editingRecord.message,
                },
              }
            : {}),
      };

      const response = await fetch("/api/rsvp", {
        method: isUpdating ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        setSubmitError(t.rsvp.errorSave);
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        data?: { id?: number; updateToken?: string };
      } | null;

      const storedRecord: RsvpSubmission = {
        ...record,
        ...(payload?.data?.id ? { id: payload.data.id } : {}),
        ...(payload?.data?.updateToken
          ? { updateToken: payload.data.updateToken }
          : {}),
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storedRecord));
        notifyRsvpStore();
      } catch {
        // Ignore storage write issues
      }
      setEditingRecord(null);
      setEditing(false);
    } catch {
      setSubmitError(t.rsvp.errorNetwork);
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit() {
    if (savedRsvp) {
      setEditingRecord(savedRsvp);
      setFullName(savedRsvp.fullName);
      setAttending(savedRsvp.attending);
      setLiquorCount(savedRsvp.liquorCount ?? 0);
      setMessage(savedRsvp.message);
    }
    setSubmitError(null);
    setEditing(true);
  }

  return (
    <section
      id="rsvp"
      className="relative py-16 px-4 bg-ivory-bg/72 backdrop-blur-[1px] overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="text-center"
      >
        <p className="font-display text-[9px] tracking-[0.28em] text-gold-deep uppercase">
          {t.rsvp.eyebrow}
        </p>
        <h2 className="mt-1.5 font-serif text-[2.25rem] tracking-[0.18em] text-ink-primary uppercase font-normal">
          {t.rsvp.heading}
        </h2>
        <p className="mt-1 text-sm text-ink-secondary italic">
          {t.rsvp.subtitle}
        </p>
      </motion.div>

      <div className="w-16 h-px bg-gold-primary/45 mx-auto my-5" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl bg-ivory-card/85 backdrop-blur-xs border border-gold-border/80 ivory-paper-shadow p-5 pb-7 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold-primary/20" />

        <AnimatePresence mode="wait">
          {savedRsvp ? (
            <motion.div
              key="rsvp-saved"
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 text-center py-6 space-y-4"
            >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.08 }}
              className="w-12 h-12 mx-auto rounded-full bg-ivory-surface border border-gold-primary/50 flex items-center justify-center"
            >
              <CheckCircle2 className="w-6 h-6 text-gold-deep" />
            </motion.div>
            <h3 className="font-script text-4xl text-gold-foil px-3 py-1.5 leading-snug">
              {t.rsvp.thankYou(savedRsvp.fullName)}
            </h3>
            <p className="text-base text-ink-secondary leading-relaxed">
              {savedRsvp.attending === "yes"
                ? t.rsvp.savedAttending(savedRsvp.liquorCount ?? 0)
                : t.rsvp.savedDeclined}
            </p>
            {savedRsvp.message && (
              <blockquote className="px-4 py-3 rounded-2xl bg-ivory-surface/75 border border-gold-border italic text-sm text-ink-secondary">
                &ldquo;{savedRsvp.message}&rdquo;
              </blockquote>
            )}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleEdit}
                className="btn-ivory-stationery w-full px-5 py-3 font-display text-[11px] tracking-[0.2em] uppercase cursor-pointer"
              >
                {t.rsvp.updateBtn}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="rsvp-form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            onSubmit={handleSubmit}
            className="relative z-10 space-y-4"
          >
            {/* Attendance Pill Choice */}
            <div>
              <label className="block font-display text-[10px] tracking-[0.22em] text-gold-deep uppercase mb-2.5 text-center">
                {t.rsvp.joiningLabel}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`py-3 px-2 font-display text-[10px] tracking-[0.16em] uppercase cursor-pointer ${
                    attending === "yes"
                      ? "btn-gold-stationery"
                      : "btn-ivory-stationery text-ink-secondary"
                  }`}
                >
                  {t.rsvp.accepts}
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`py-3 px-2 rounded-xl border font-display text-[10px] tracking-[0.16em] uppercase transition-all cursor-pointer ${
                    attending === "no"
                      ? "bg-ink-primary text-white border-ink-primary shadow-sm"
                      : "btn-ivory-stationery text-ink-secondary"
                  }`}
                >
                  {t.rsvp.declines}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-display text-[10px] tracking-[0.2em] text-ink-secondary uppercase mb-1"
              >
                {t.rsvp.nameLabel}
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.rsvp.namePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl text-base bg-ivory-bg/85 border border-gold-border focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/15 focus:outline-none text-ink-primary placeholder:text-ink-muted/60 transition-all"
              />
            </div>

            <AnimatePresence initial={false}>
              {attending === "yes" && (
                <motion.div
                  key="liquor-select"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <label
                    htmlFor="rsvp-liquor"
                    className="flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-ink-secondary uppercase mb-1"
                  >
                    <Wine className="w-3 h-3 text-gold-primary" />
                    {t.rsvp.liquorLabel}
                  </label>
                  <select
                    id="rsvp-liquor"
                    value={liquorCount}
                    onChange={(e) => setLiquorCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl text-base bg-ivory-bg/85 border border-gold-border focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/15 focus:outline-none text-ink-primary transition-all"
                  >
                    <option value={0}>{t.rsvp.liquorZero}</option>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {t.rsvp.guestCountLabel(num)}
                      </option>
                    ))}
                  </select>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label
                htmlFor="rsvp-message"
                className="block font-display text-[10px] tracking-[0.2em] text-ink-secondary uppercase mb-1"
              >
                {t.rsvp.messageLabel}
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.rsvp.messagePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl text-base bg-ivory-bg/85 border border-gold-border focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/15 focus:outline-none text-ink-primary placeholder:text-ink-muted/60 resize-none transition-all"
              />
            </div>

            {submitError && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2 text-center">
                {submitError}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.985 }}
              className="btn-gold-stationery w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 font-display text-[11px] tracking-[0.22em] uppercase cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? t.rsvp.sendingBtn : t.rsvp.sendBtn}
            </motion.button>
          </motion.form>
        )}
        </AnimatePresence>

        {/* Direct phone contact bar */}
        <div className="relative z-10 mt-6 pt-5 border-t border-gold-border/70 text-center">
          <p className="font-display text-[9px] tracking-[0.22em] text-ink-muted uppercase mb-2.5">
            {t.rsvp.callLabel}
          </p>
          <div className="flex items-center justify-center gap-3 text-xs font-display tracking-[0.14em] text-ink-primary">
            <a
              href="tel:+94750479582"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-surface/70 border border-gold-border/70 hover:border-gold-primary text-ink-primary hover:text-gold-deep transition-colors"
            >
              <Phone className="w-3 h-3 text-gold-primary" />
              075 047 9582
            </a>
            <a
              href="tel:+94759328084"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-surface/70 border border-gold-border/70 hover:border-gold-primary text-ink-primary hover:text-gold-deep transition-colors"
            >
              <Phone className="w-3 h-3 text-gold-primary" />
              075 932 8084
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
