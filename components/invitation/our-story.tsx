import { coupleData } from "@/lib/couple-data"
import { Reveal } from "@/components/invitation/reveal"

export function OurStory() {
  return (
    <section className="mx-auto max-w-lg px-6 py-14 text-center">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.25em] text-accent uppercase sm:text-base">
          Our Story
        </p>
        <div className="gold-divider mx-auto mt-3 w-12" />
      </Reveal>
      <div className="mt-6 space-y-4">
        {coupleData.story.map((paragraph, index) => (
          <Reveal key={index} delay={index * 0.1}>
            <p className="font-serif text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
