"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Leaf } from "lucide-react"

const SPARKLES = Array.from({ length: 12 }, (_, i) => {
  const angle = ((-60 + (120 / 11) * i) * Math.PI) / 180
  const distance = 55 + ((i * 37) % 45)
  return {
    dx: Math.sin(angle) * distance,
    dy: -Math.cos(angle) * distance,
    size: 3 + (i % 3),
    delay: (i % 5) * 0.04,
  }
})

export function EnvelopeIntro({ children }: { children: React.ReactNode }) {
  const [flapOpen, setFlapOpen] = useState(false)
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [opened])

  const handleOpen = () => {
    if (flapOpen) return
    setFlapOpen(true)
    setTimeout(() => setOpened(true), 1450)
  }

  return (
    <>
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="envelope"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-background px-6 text-center"
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          >
            <motion.button
              type="button"
              aria-label="Open your invitation"
              onClick={handleOpen}
              className="relative block w-64 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-72"
              style={{ perspective: 2000 }}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={flapOpen ? undefined : { y: -3 }}
            >
              <div className="relative aspect-[3/2] w-full">
                {/* envelope body */}
                <div className="absolute inset-0 rounded-md bg-gradient-to-b from-[#fdfaf2] to-[#f3e8cd] shadow-[0_25px_50px_-20px_rgba(43,38,32,0.4)] ring-1 ring-[#e2d5b3]" />

                {/* pocket fold lines */}
                <svg
                  viewBox="0 0 300 200"
                  className="absolute inset-0 h-full w-full text-[#d9c89e]"
                  fill="none"
                >
                  <path d="M6 8 L150 118 L294 8" stroke="currentColor" strokeWidth="1.25" />
                  <path
                    d="M6 192 L118 96"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <path
                    d="M294 192 L182 96"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                </svg>

                {/* light burst from behind the seal, blooms as the seal breaks */}
                <motion.div
                  className="pointer-events-none absolute top-1/2 left-1/2 -z-0 rounded-full"
                  style={{
                    x: "-50%",
                    y: "-50%",
                    background:
                      "radial-gradient(circle, rgba(255,247,222,0.95) 0%, rgba(249,214,116,0.55) 32%, rgba(249,214,116,0) 70%)",
                  }}
                  initial={{ width: 16, height: 16, opacity: 0 }}
                  animate={
                    flapOpen
                      ? {
                          width: 260,
                          height: 260,
                          opacity: [0, 1, 0.7, 0],
                          transition: {
                            duration: 1.2,
                            delay: 0.15,
                            times: [0, 0.3, 0.6, 1],
                            ease: "easeOut",
                          },
                        }
                      : { width: 16, height: 16, opacity: 0 }
                  }
                />

                {/* flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 z-10 h-1/2 origin-top"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateX: flapOpen ? -132 : 0 }}
                  transition={{ duration: 0.75, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
                >
                  {/* front face (cream) */}
                  <div
                    className="absolute inset-0 rounded-t-md"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      backfaceVisibility: "hidden",
                      background: "linear-gradient(160deg, #fdf9ef 0%, #eeddb4 100%)",
                    }}
                  />
                  {/* back face (gold foil), revealed once the flap folds past vertical */}
                  <div
                    className="absolute inset-0 rounded-t-md"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      backfaceVisibility: "hidden",
                      transform: "rotateX(180deg)",
                      background:
                        "linear-gradient(155deg, #fbe7a8 0%, #caa23f 35%, #f6d788 55%, #9c7527 80%, #f3d074 100%)",
                    }}
                  />
                </motion.div>

                {/* wax seal, breaks and fades as the flap lifts */}
                <motion.div
                  className="absolute top-1/2 left-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#c9a75d] via-[#b08d57] to-[#8f6f3f] shadow-md ring-1 ring-black/10 sm:size-16"
                  animate={
                    flapOpen
                      ? { opacity: 0, scale: 0.6, rotate: 20, transition: { duration: 0.4, delay: 0.2, ease: "easeIn" } }
                      : { opacity: 1, scale: 1, rotate: 0 }
                  }
                >
                  <Leaf className="size-6 text-[#2f4436] sm:size-7" strokeWidth={1.5} />
                </motion.div>

                {/* sparkle burst */}
                <div className="absolute top-1/2 left-1/2 z-20 size-0">
                  {SPARKLES.map((s, i) => (
                    <motion.span
                      key={i}
                      className="absolute rounded-full bg-[#f5c34d]"
                      style={{
                        width: s.size,
                        height: s.size,
                        top: 0,
                        left: 0,
                        boxShadow: "0 0 6px 1px rgba(245,195,77,0.8)",
                      }}
                      initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                      animate={
                        flapOpen
                          ? {
                              x: s.dx,
                              y: s.dy,
                              opacity: [0, 1, 0],
                              scale: [0, 1, 0.4],
                              transition: { duration: 0.9, delay: 0.55 + s.delay, ease: "easeOut" },
                            }
                          : { x: 0, y: 0, opacity: 0, scale: 0 }
                      }
                    />
                  ))}
                </div>
              </div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-1"
            >
              <p className="font-serif text-lg text-foreground">
                You&rsquo;re invited
              </p>
              <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
                {flapOpen ? "Opening..." : "Tap the seal to open"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ duration: 0.9, delay: opened ? 0.15 : 0 }}
      >
        {children}
      </motion.div>
    </>
  )
}
