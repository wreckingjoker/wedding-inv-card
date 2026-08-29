"use client"

import { motion, AnimatePresence } from "framer-motion"

import type { RsvpEntry } from "@/hooks/use-rsvp"
import { Badge } from "@/components/ui/badge"

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diffMs / 86_400_000)
  if (days <= 0) return "today"
  if (days === 1) return "yesterday"
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

export function Guestbook({ entries }: { entries: RsvpEntry[] }) {
  const wishes = [...entries]
    .filter((entry) => entry.message)
    .sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    )
    .slice(0, 6)

  if (wishes.length === 0) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        Be the first to leave a note for the couple.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {wishes.map((entry) => (
          <motion.li
            key={entry.id}
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-accent/20 bg-card/60 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium text-foreground">{entry.name}</p>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-accent/40 text-[0.65rem] text-muted-foreground"
                >
                  {entry.attending === "yes" ? "Attending" : "Can't make it"}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {timeAgo(entry.submittedAt)}
                </span>
              </div>
            </div>
            <p className="mt-1.5 text-sm text-foreground/85">
              &ldquo;{entry.message}&rdquo;
            </p>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
