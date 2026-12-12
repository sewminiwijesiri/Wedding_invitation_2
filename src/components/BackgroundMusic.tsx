"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Music } from "lucide-react";
import { useEnvelopeStage } from "./EnvelopeIntro";
import { useLanguage } from "./LanguageProvider";

/**
 * Background instrumental audio path served from public/audio/song.mp3.
 */
export const BACKGROUND_MUSIC_SRC = "/audio/song.mp3";
const BACKGROUND_VOLUME = 0.3;

interface BackgroundMusicContextValue {
  isPlaying: boolean;
  startMusic: () => void;
  togglePlay: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextValue>({
  isPlaying: false,
  startMusic: () => {},
  togglePlay: () => {},
});

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}

export function BackgroundMusicProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const envelopeStage = useEnvelopeStage();
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaceholderHint, setShowPlaceholderHint] = useState(false);

  const revealPlaceholderHint = useCallback(() => {
    setShowPlaceholderHint(true);
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = setTimeout(() => {
      setShowPlaceholderHint(false);
    }, 4000);
  }, []);

  const attemptAutoplay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return false;

    audio.volume = BACKGROUND_VOLUME;
    audio.loop = true;
    if (!audio.paused) return true;

    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = BACKGROUND_VOLUME;
      audio.loop = true;
    }

    let cleanedUp = false;
    const handleFirstInteraction = async () => {
      if (cleanedUp || userPausedRef.current) return;
      const started = await attemptAutoplay();
      if (started) {
        removeListeners();
      }
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    attemptAutoplay().then((started) => {
      if (!started && !cleanedUp) {
        window.addEventListener("pointerdown", handleFirstInteraction, {
          passive: true,
        });
        window.addEventListener("touchstart", handleFirstInteraction, {
          passive: true,
        });
        window.addEventListener("keydown", handleFirstInteraction, {
          passive: true,
        });
      }
    });

    return () => {
      cleanedUp = true;
      removeListeners();
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, [attemptAutoplay]);

  const startMusic = useCallback(async () => {
    if (userPausedRef.current) return;
    await attemptAutoplay();
  }, [attemptAutoplay]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    audio.volume = BACKGROUND_VOLUME;
    audio.loop = true;
    try {
      await audio.play();
      setIsPlaying(true);
      setShowPlaceholderHint(false);
    } catch {
      setIsPlaying(false);
      revealPlaceholderHint();
    }
  }, [revealPlaceholderHint]);

  const showControl = envelopeStage !== "closed";

  return (
    <BackgroundMusicContext.Provider
      value={{ isPlaying, startMusic, togglePlay }}
    >
      {/* Soft, continuous instrumental loop (30% background volume) */}
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC_SRC}
        autoPlay
        loop
        preload="auto"
        onPlay={() => {
          setIsPlaying(true);
          setShowPlaceholderHint(false);
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      {children}

      {/* Minimalist white-and-gold music toggle button */}
      <AnimatePresence>
        {showControl && (
          <div className="pointer-events-none fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-50 flex flex-col items-end gap-2">
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={togglePlay}
              aria-label={isPlaying ? t.music.pauseLabel : t.music.playLabel}
              aria-pressed={isPlaying}
              title={isPlaying ? t.music.pauseLabel : t.music.playLabel}
              className={`pointer-events-auto relative w-9 h-9 rounded-full flex items-center justify-center bg-ivory-card/90 backdrop-blur-md border transition-all cursor-pointer active:scale-95 ${
                isPlaying
                  ? "border-gold-primary/75 text-gold-deep ring-2 ring-gold-primary/20 shadow-[0_6px_18px_-8px_rgba(140,111,62,0.4)]"
                  : "border-gold-border text-ink-muted hover:border-gold-primary/60 hover:text-gold-deep shadow-[0_4px_14px_-8px_rgba(78,63,38,0.22)]"
              }`}
            >
              <motion.span
                animate={isPlaying ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                transition={
                  isPlaying
                    ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
                className="relative inline-flex items-center justify-center"
              >
                <Music className="w-4 h-4" />
                {!isPlaying && (
                  <span
                    aria-hidden="true"
                    className="absolute w-5 h-[1.5px] bg-current rotate-45 rounded-full opacity-75"
                  />
                )}
              </motion.span>
            </motion.button>

            <AnimatePresence>
              {showPlaceholderHint && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-auto max-w-[230px] rounded-xl bg-ivory-card/95 backdrop-blur-md border border-gold-border px-3 py-2 text-right shadow-sm"
                >
                  <p className="text-[11px] text-ink-secondary leading-snug">
                    {t.music.hintPrefix}{" "}
                    <code className="font-mono text-[10px] text-gold-deep">
                      public/audio/song.mp3
                    </code>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </BackgroundMusicContext.Provider>
  );
}
