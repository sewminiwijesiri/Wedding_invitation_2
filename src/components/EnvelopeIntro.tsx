"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useLanguage } from "./LanguageProvider";

const ENVELOPE_SRC = "/images/519321400808253487.jpg";

interface EnvelopeIntroWrapperProps {
  children: React.ReactNode;
}

type Stage = "closed" | "opening" | "opened";

const EnvelopeStageContext = createContext<Stage>("closed");

export function useEnvelopeStage(): Stage {
  return useContext(EnvelopeStageContext);
}

const FLAP_TRANSITION = {
  duration: 4.2,
  delay: 0,
  ease: [0.16, 1, 0.3, 1] as const,
};

function scrollToTopInstant() {
  const html = document.documentElement;
  const prevScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  html.style.scrollBehavior = prevScrollBehavior;
}

export function EnvelopeIntroWrapper({ children }: EnvelopeIntroWrapperProps) {
  const { t } = useLanguage();
  const [stage, setStage] = useState<Stage>("closed");

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    scrollToTopInstant();

    // Pause on the closed embossed envelope, then begin opening all 4 flaps together
    const startTimer = setTimeout(() => {
      setStage((prev) => (prev === "closed" ? "opening" : prev));
    }, 1500);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (stage !== "opening") return;
    scrollToTopInstant();
    const finishTimer = setTimeout(() => {
      setStage("opened");
    }, 4300);

    return () => clearTimeout(finishTimer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "opened") {
      document.body.style.overflow = "hidden";
      scrollToTopInstant();
    } else {
      document.body.style.overflow = "";
      scrollToTopInstant();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  function handleManualOpen() {
    if (stage === "closed") {
      setStage("opening");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <EnvelopeStageContext.Provider value={stage}>
        {/* Underlying wedding website revealed directly as all 4 flaps open */}
        <motion.div
          initial={false}
          animate={{
            opacity: stage === "closed" ? 0 : 1,
            scale: stage === "closed" ? 0.96 : 1,
          }}
          transition={{
            duration: 3.4,
            delay: stage === "opening" ? 0.2 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.div>

        {/* Transparent 3D overlay holding the 4 synchronized envelope flaps */}
        <AnimatePresence>
          {stage !== "opened" && (
          <motion.div
            key="envelope-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleManualOpen}
            role="button"
            tabIndex={0}
            aria-label={t.envelopeAriaLabel}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleManualOpen();
            }}
            className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60] overflow-hidden pointer-events-auto cursor-pointer select-none"
            style={{ perspective: "1400px" }}
          >
            {/* Top Flap */}
            <motion.div
              animate={{
                rotateX: stage === "opening" ? 105 : 0,
                y: stage === "opening" ? "-20%" : "0%",
                opacity: stage === "opening" ? 0 : 1,
              }}
              transition={FLAP_TRANSITION}
              className="absolute inset-0"
              style={{
                transformOrigin: "top center",
                clipPath: "polygon(0% 0%, 100% 0%, 50% 50%)",
              }}
            >
              <Image
                src={ENVELOPE_SRC}
                alt=""
                fill
                priority
                sizes="(max-width: 430px) 100vw, 430px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Bottom Flap */}
            <motion.div
              animate={{
                rotateX: stage === "opening" ? -105 : 0,
                y: stage === "opening" ? "20%" : "0%",
                opacity: stage === "opening" ? 0 : 1,
              }}
              transition={FLAP_TRANSITION}
              className="absolute inset-0"
              style={{
                transformOrigin: "bottom center",
                clipPath: "polygon(0% 100%, 50% 50%, 100% 100%)",
              }}
            >
              <Image
                src={ENVELOPE_SRC}
                alt=""
                fill
                priority
                sizes="(max-width: 430px) 100vw, 430px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Left Flap */}
            <motion.div
              animate={{
                rotateY: stage === "opening" ? -105 : 0,
                x: stage === "opening" ? "-20%" : "0%",
                opacity: stage === "opening" ? 0 : 1,
              }}
              transition={FLAP_TRANSITION}
              className="absolute inset-0"
              style={{
                transformOrigin: "left center",
                clipPath: "polygon(0% 0%, 51.5% 50%, 0% 100%)",
              }}
            >
              <Image
                src={ENVELOPE_SRC}
                alt="Embossed ivory wedding envelope"
                fill
                priority
                sizes="(max-width: 430px) 100vw, 430px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Right Flap */}
            <motion.div
              animate={{
                rotateY: stage === "opening" ? 105 : 0,
                x: stage === "opening" ? "20%" : "0%",
                opacity: stage === "opening" ? 0 : 1,
              }}
              transition={FLAP_TRANSITION}
              className="absolute inset-0"
              style={{
                transformOrigin: "right center",
                clipPath: "polygon(100% 0%, 48.5% 50%, 100% 100%)",
              }}
            >
              <Image
                src={ENVELOPE_SRC}
                alt=""
                fill
                priority
                sizes="(max-width: 430px) 100vw, 430px"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </EnvelopeStageContext.Provider>
    </MotionConfig>
  );
}
