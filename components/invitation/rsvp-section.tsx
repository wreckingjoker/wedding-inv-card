"use client"

import { useRsvp } from "@/hooks/use-rsvp"
import { coupleData } from "@/lib/couple-data"
import { Reveal } from "@/components/invitation/reveal"
import { RsvpForm } from "@/components/invitation/rsvp-form"
import { RsvpStats } from "@/components/invitation/rsvp-stats"
import { Guestbook } from "@/components/invitation/guestbook"

export function RsvpSection() {
  const { isReady, entries, submitRsvp, stats } = useRsvp()

  return (
    <section
      id="rsvp"
      className="mx-auto max-w-3xl px-6 py-14"
    >
      <Reveal className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase sm:text-base">
          RSVP
        </p>
        <div className="gold-divider mx-auto mt-3 w-12" />
        <p className="mt-4 text-sm text-muted-foreground">
          Kindly respond by {coupleData.rsvpDeadlineLabel}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Reveal>
          <RsvpForm onSubmitRsvp={submitRsvp} />
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          {isReady && <RsvpStats stats={stats} />}
          <div>
            <p className="mb-3 text-[0.65rem] tracking-[0.25em] text-muted-foreground uppercase">
              Well wishes
            </p>
            {isReady && <Guestbook entries={entries} />}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
