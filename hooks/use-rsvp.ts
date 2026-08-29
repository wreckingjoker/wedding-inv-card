"use client"

import { useCallback, useEffect, useState } from "react"

import { coupleData } from "@/lib/couple-data"
import { demoRsvps } from "@/lib/demo-rsvps"

export type RsvpAttendance = "yes" | "no"

export type RsvpEntry = {
  id: string
  name: string
  attending: RsvpAttendance
  guests: number
  message?: string
  submittedAt: string
}

export type RsvpSubmission = Omit<RsvpEntry, "id" | "submittedAt">

const STORAGE_KEY = "wedding-rsvp:entries"

function readEntries(): RsvpEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as RsvpEntry[]) : []
  } catch {
    return []
  }
}

function writeEntries(entries: RsvpEntry[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function useRsvp() {
  const [entries, setEntries] = useState<RsvpEntry[]>([])
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const existing = readEntries()
      if (existing.length > 0) {
        setEntries(existing)
      } else {
        writeEntries(demoRsvps)
        setEntries(demoRsvps)
      }
      setIsReady(true)
    }, 0)
    return () => clearTimeout(timeout)
  }, [])

  const submitRsvp = useCallback((submission: RsvpSubmission) => {
    const entry: RsvpEntry = {
      ...submission,
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
    }
    setEntries((prev) => {
      const next = [...prev, entry]
      writeEntries(next)
      return next
    })
    return entry
  }, [])

  const attending = entries.filter((entry) => entry.attending === "yes")
  const declining = entries.filter((entry) => entry.attending === "no")
  const totalGuests = attending.reduce((sum, entry) => sum + entry.guests, 0)
  const responseRate = coupleData.capacity
    ? Math.min(100, Math.round((totalGuests / coupleData.capacity) * 100))
    : 0

  return {
    isReady,
    entries,
    submitRsvp,
    stats: {
      attendingCount: attending.length,
      decliningCount: declining.length,
      totalGuests,
      capacity: coupleData.capacity,
      responseRate,
    },
  }
}
