"use client"

import { useEffect, useState } from "react"

import { coupleData } from "@/lib/couple-data"
import { Reveal } from "@/components/invitation/reveal"

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(
    0,
    new Date(coupleData.weddingDateISO).getTime() - Date.now()
  )
  const seconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft())
    const immediate = setTimeout(tick, 0)
    const interval = setInterval(tick, 1000)
    return () => {
      clearTimeout(immediate)
      clearInterval(interval)
    }
  }, [])

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ]

  return (
    <Reveal className="mx-auto flex max-w-md justify-center gap-4 px-6 sm:gap-8">
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center gap-1">
          <span className="font-serif text-3xl tabular-nums text-primary sm:text-4xl">
            {timeLeft ? String(unit.value).padStart(2, "0") : "--"}
          </span>
          <span className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
            {unit.label}
          </span>
        </div>
      ))}
    </Reveal>
  )
}
