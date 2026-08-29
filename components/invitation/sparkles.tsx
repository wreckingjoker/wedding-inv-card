"use client"

import { motion } from "framer-motion"

type SparkleSpec = {
  top: number
  side: number
  size: number
  delay: number
  corner: "left" | "right"
}

const SPARKLES: SparkleSpec[] = [
  { corner: "left", top: 4, side: 10, size: 20, delay: 0 },
  { corner: "left", top: 34, side: 40, size: 11, delay: 0.7 },
  { corner: "left", top: 14, side: 62, size: 7, delay: 1.4 },
  { corner: "right", top: 8, side: 14, size: 22, delay: 0.35 },
  { corner: "right", top: 40, side: 44, size: 12, delay: 1.05 },
  { corner: "right", top: 18, side: 68, size: 8, delay: 1.75 },
]

function Sparkle({ size, delay }: { size: number; delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{
        filter:
          "drop-shadow(0 0 4px rgba(255,214,97,0.95)) drop-shadow(0 0 9px rgba(255,197,77,0.6))",
      }}
      initial={{ opacity: 0.45, scale: 0.7, rotate: 0 }}
      animate={{
        opacity: [0.45, 1, 0.45],
        scale: [0.7, 1.25, 0.7],
        rotate: [0, 20, 0],
      }}
      transition={{ duration: 2.4, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 0c.9 7.1 4.9 11.1 12 12-7.1.9-11.1 4.9-12 12-.9-7.1-4.9-11.1-12-12 7.1-.9 11.1-4.9 12-12Z"
        fill="#ffd561"
      />
      <circle cx="12" cy="12" r="2.1" fill="#fff8e6" />
    </motion.svg>
  )
}

export function CornerSparkles() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 sm:h-28">
      {SPARKLES.map((s, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: s.top,
            [s.corner === "left" ? "left" : "right"]: s.side,
          }}
        >
          <Sparkle size={s.size} delay={s.delay} />
        </div>
      ))}
    </div>
  )
}
