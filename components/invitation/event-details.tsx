import { Clock, MapPin } from "lucide-react"

import { coupleData } from "@/lib/couple-data"
import { Reveal } from "@/components/invitation/reveal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const events = [coupleData.ceremony, coupleData.reception]

export function EventDetails() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <Reveal className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase sm:text-base">
          The Details
        </p>
        <div className="gold-divider mx-auto mt-3 w-12" />
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {events.map((event, index) => {
          const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            event.address
          )}`
          return (
            <Reveal key={event.title} delay={index * 0.12}>
              <Card className="h-full border-none ring-1 ring-accent/25">
                <CardHeader>
                  <CardTitle className="text-2xl">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-foreground/85">
                  <div className="flex items-center gap-2.5">
                    <Clock className="size-4 shrink-0 text-accent" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-medium text-foreground">
                        {event.venue}
                      </p>
                      <a
                        href={mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground underline decoration-accent/40 underline-offset-2 hover:text-foreground"
                      >
                        {event.address}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
