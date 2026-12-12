"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Eye,
  EyeOff,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
  Wine,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface AdminRsvpRow {
  id: number;
  full_name: string;
  attending: "yes" | "no";
  liquor_count: number;
  message: string;
  submitted_at: string | null;
  created_at: string;
}

interface AdminSummary {
  totalResponses: number;
  attendingParties: number;
  declinedParties: number;
  totalLiquorCount: number;
}

export function AdminPortalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  const [authState, setAuthState] = useState<
    "checking" | "locked" | "unlocked"
  >("checking");
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [rows, setRows] = useState<AdminRsvpRow[]>([]);
  const [summary, setSummary] = useState<AdminSummary>({
    totalResponses: 0,
    attendingParties: 0,
    declinedParties: 0,
    totalLiquorCount: 0,
  });
  const [dataBusy, setDataBusy] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadRsvps = useCallback(async () => {
    setDataBusy(true);
    setDataError(null);
    try {
      const res = await fetch("/api/admin/rsvps", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("locked");
        return;
      }

      const payload = (await res.json()) as {
        rows?: AdminRsvpRow[];
        summary?: AdminSummary;
        error?: string;
      };

      setAuthState("unlocked");
      if (!res.ok) {
        setDataError(payload.error || "Unable to load RSVPs.");
        return;
      }

      setRows(payload.rows ?? []);
      setSummary(
        payload.summary ?? {
          totalResponses: 0,
          attendingParties: 0,
          declinedParties: 0,
          totalLiquorCount: 0,
        }
      );
    } catch {
      setDataError("Network error while loading RSVPs.");
    } finally {
      setDataBusy(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    async function checkSession() {
      try {
        const sessionRes = await fetch("/api/admin/login", {
          cache: "no-store",
        });
        if (cancelled) return;
        const sessionData = (await sessionRes.json()) as {
          authenticated?: boolean;
        };

        if (!sessionData.authenticated) {
          setAuthState("locked");
          return;
        }

        const res = await fetch("/api/admin/rsvps", { cache: "no-store" });
        if (cancelled) return;
        if (res.status === 401) {
          setAuthState("locked");
          return;
        }

        const payload = (await res.json()) as {
          rows?: AdminRsvpRow[];
          summary?: AdminSummary;
          error?: string;
        };
        if (cancelled) return;

        setAuthState("unlocked");
        if (!res.ok) {
          setDataError(payload.error || "Unable to load RSVPs.");
          return;
        }

        setRows(payload.rows ?? []);
        setSummary(
          payload.summary ?? {
            totalResponses: 0,
            attendingParties: 0,
            declinedParties: 0,
            totalLiquorCount: 0,
          }
        );
      } catch {
        if (!cancelled) {
          setAuthState("locked");
        }
      }
    }

    checkSession();
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!passcode.trim() || loginBusy) return;

    setLoginBusy(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passcode }),
      });

      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setLoginError(payload.error || "Incorrect passcode.");
        return;
      }

      setPasscode("");
      await loadRsvps();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/login", { method: "DELETE" });
    } catch {
      // Ignore logout network issues
    }
    setAuthState("locked");
    setRows([]);
    setDataError(null);
  }

  async function handleDelete(id: number) {
    if (deletingId !== null) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/rsvps?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await loadRsvps();
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-ink-primary/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.admin.loginTitle}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] max-h-[86svh] flex flex-col rounded-3xl bg-ivory-card border border-gold-border ivory-paper-shadow overflow-hidden text-left"
          >
            <div className="pointer-events-none absolute inset-2 rounded-2xl border border-gold-primary/20" />

            {/* Modal Header */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-5 pb-3 border-b border-gold-border/60">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-ivory-surface border border-gold-border flex items-center justify-center text-gold-deep">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-display text-xs tracking-[0.18em] text-ink-primary uppercase">
                  {authState === "unlocked"
                    ? t.admin.dashboardTitle
                    : t.admin.loginTitle}
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                {authState === "unlocked" && (
                  <>
                    <button
                      type="button"
                      onClick={loadRsvps}
                      disabled={dataBusy}
                      aria-label={t.admin.refresh}
                      title={t.admin.refresh}
                      className="p-1.5 rounded-full text-ink-muted hover:text-gold-deep hover:bg-ivory-surface transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          dataBusy ? "animate-spin" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      aria-label={t.admin.signOut}
                      title={t.admin.signOut}
                      className="p-1.5 rounded-full text-ink-muted hover:text-gold-deep hover:bg-ivory-surface transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.admin.close}
                  className="p-1.5 rounded-full text-ink-muted hover:text-ink-primary hover:bg-ivory-surface transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative z-10 p-5 overflow-y-auto flex-1">
              {authState === "checking" && (
                <div className="py-10 text-center text-sm text-ink-muted italic">
                  ...
                </div>
              )}

              {authState === "locked" && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <p className="text-sm text-ink-secondary italic text-center">
                    {t.admin.loginSubtitle}
                  </p>

                  <div>
                    <label
                      htmlFor="admin-passcode"
                      className="block font-display text-[10px] tracking-[0.2em] text-ink-secondary uppercase mb-1.5"
                    >
                      {t.admin.passcodeLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="admin-passcode"
                        type={showPasscode ? "text" : "password"}
                        required
                        autoFocus
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder={t.admin.passcodePlaceholder}
                        className="w-full pl-4 pr-10 py-2.5 rounded-xl text-base bg-ivory-bg/90 border border-gold-border focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/15 focus:outline-none text-ink-primary transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasscode((prev) => !prev)}
                        aria-label={
                          showPasscode ? "Hide passcode" : "Show passcode"
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-gold-deep cursor-pointer"
                      >
                        {showPasscode ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center">
                      {loginError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loginBusy}
                    className="btn-gold-stationery w-full py-3 font-display text-[10px] tracking-[0.22em] uppercase cursor-pointer disabled:opacity-60"
                  >
                    {loginBusy ? t.admin.unlockingBtn : t.admin.unlockBtn}
                  </button>
                </form>
              )}

              {authState === "unlocked" && (
                <div className="space-y-4">
                  {/* Totals Summary Strip */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-2xl bg-gradient-to-b from-ivory-surface to-ivory-bg border border-gold-primary/45 p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-gold-deep">
                        <Wine className="w-3.5 h-3.5" />
                        <span className="font-serif text-2xl font-semibold leading-none tabular-nums">
                          {summary.totalLiquorCount}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-[8px] tracking-[0.14em] text-gold-deep uppercase">
                        {t.admin.totalLiquor}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-ivory-bg border border-gold-border p-3 text-center">
                      <div className="font-serif text-2xl font-semibold text-ink-primary leading-none tabular-nums">
                        {summary.attendingParties}
                      </div>
                      <p className="mt-1.5 font-display text-[8px] tracking-[0.14em] text-ink-secondary uppercase">
                        {t.admin.attending}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-ivory-bg border border-gold-border p-3 text-center">
                      <div className="font-serif text-2xl font-semibold text-ink-muted leading-none tabular-nums">
                        {summary.declinedParties}
                      </div>
                      <p className="mt-1.5 font-display text-[8px] tracking-[0.14em] text-ink-muted uppercase">
                        {t.admin.declined}
                      </p>
                    </div>
                  </div>

                  {dataError ? (
                    <div className="rounded-2xl bg-amber-50/90 border border-amber-200 px-3.5 py-3 text-xs text-amber-900 leading-relaxed">
                      {dataError}
                    </div>
                  ) : rows.length === 0 ? (
                    <p className="py-8 text-center text-sm text-ink-muted italic">
                      {t.admin.emptyList}
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {rows.map((row) => (
                        <div
                          key={row.id}
                          className="rounded-2xl bg-ivory-bg/90 border border-gold-border/85 p-3.5 space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-serif text-base font-semibold text-ink-primary leading-snug truncate">
                                {row.full_name}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-display text-[8px] tracking-[0.14em] uppercase ${
                                    row.attending === "yes"
                                      ? "bg-gold-primary/15 text-gold-deep border border-gold-primary/35"
                                      : "bg-ivory-surface text-ink-muted border border-gold-border"
                                  }`}
                                >
                                  {row.attending === "yes"
                                    ? t.rsvp.accepts
                                    : t.rsvp.declines}
                                </span>
                                {row.attending === "yes" && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-ivory-card border border-gold-border text-[11px] text-ink-secondary">
                                    <Wine className="w-2.5 h-2.5 text-gold-primary" />
                                    {row.liquor_count}
                                  </span>
                                )}
                                {row.submitted_at && (
                                  <span className="text-[11px] text-ink-muted italic">
                                    {row.submitted_at}
                                  </span>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDelete(row.id)}
                              disabled={deletingId === row.id}
                              aria-label={`Delete ${row.full_name}`}
                              className="p-1.5 rounded-full text-ink-muted hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-40 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {row.message && (
                            <p className="text-xs text-ink-secondary italic border-t border-gold-border/50 pt-1.5">
                              &ldquo;{row.message}&rdquo;
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
