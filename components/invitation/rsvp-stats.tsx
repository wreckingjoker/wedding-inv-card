"use client"

import { AnimatePresence, motion } from "framer-motion"

import { Progress } from "@/components/ui/progress"

type Stats = {
  attendingCount: number
  decliningCount: number
  totalGuests: number
  capacity: number
  responseRate: number
}

function AnimatedNumber({ value }: { value: number }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function RsvpStats({ stats }: { stats: Stats }) {
  const tiles = [
    { label: "Joyfully Attending", value: stats.attendingCount },
    { label: "Guests Confirmed", value: stats.totalGuests },
    { label: "Well Wishes Sent", value: stats.decliningCount + stats.attendingCount },
  ]

  return (
    <div className="space-y-6 rounded-2xl border border-accent/25 bg-card/60 p-6">
      <div className="grid grid-cols-3 gap-3 text-center">
        {tiles.map((tile) => (
          <div key={tile.label} className="flex flex-col items-center gap-1">
            <span className="font-serif text-3xl text-primary">
              <AnimatedNumber value={tile.value} />
            </span>
            <span className="text-[0.6rem] leading-tight tracking-[0.15em] text-muted-foreground uppercase">
              {tile.label}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Seats reserved</span>
          <span className="tabular-nums">
            {stats.totalGuests} / {stats.capacity}
          </span>
        </div>
        <Progress value={stats.responseRate} />
      </div>
    </div>
  )
}
