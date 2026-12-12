"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import couplePortrait from "../../public/images/Joyful Cream Wedding Portrait.png";

const GOLD_MOTES = [
  { left: "12%", top: "24%", size: 4, duration: 9.5, delay: 0.4 },
  { left: "26%", top: "68%", size: 3, duration: 11.2, delay: 1.8 },
  { left: "38%", top: "36%", size: 3.5, duration: 8.8, delay: 3.1 },
  { left: "52%", top: "76%", size: 4.5, duration: 10.4, delay: 0.9 },
  { left: "67%", top: "28%", size: 3, duration: 9.2, delay: 2.5 },
  { left: "78%", top: "58%", size: 4, duration: 11.8, delay: 1.2 },
  { left: "86%", top: "38%", size: 3, duration: 8.5, delay: 4.0 },
  { left: "18%", top: "48%", size: 3.5, duration: 10.6, delay: 2.9 },
  { left: "60%", top: "18%", size: 3, duration: 9.8, delay: 3.6 },
  { left: "44%", top: "56%", size: 3.5, duration: 12.0, delay: 0.2 },
];

export function PortraitBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-0 overflow-hidden bg-ivory-bg"
    >
      {/* Gentle breathing motion on the illustrated wedding portrait */}
      <motion.div
        animate={{ scale: [1, 1.038, 1], y: [0, -6, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full"
      >
        <Image
          src={couplePortrait}
          alt=""
          fill
          preload
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center opacity-50"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ivory-bg/35 via-ivory-bg/50 to-ivory-bg/75" />

      {/* Subtle floating champagne-gold dust motes */}
      {GOLD_MOTES.map((mote, index) => (
        <motion.span
          key={index}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
          }}
          initial={{ opacity: 0, y: 12, scale: 0.7 }}
          animate={{
            opacity: [0, 0.55, 0.2, 0.6, 0],
            y: [12, -14, -36],
            scale: [0.7, 1.15, 0.8],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-gold-light shadow-[0_0_8px_rgba(198,172,116,0.75)]"
        />
      ))}
    </div>
  );
}
