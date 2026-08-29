import { EnvelopeIntro } from "@/components/invitation/envelope-intro";
import { Hero } from "@/components/invitation/hero";
import { Countdown } from "@/components/invitation/countdown";
import { OurStory } from "@/components/invitation/our-story";
import { EventDetails } from "@/components/invitation/event-details";
import { RsvpSection } from "@/components/invitation/rsvp-section";
import { InvitationFooter } from "@/components/invitation/footer";

export default function Home() {
  return (
    <EnvelopeIntro>
      <main className="flex flex-1 flex-col">
        <Hero />
        <Countdown />
        <OurStory />
        <EventDetails />
        <RsvpSection />
        <InvitationFooter />
      </main>
    </EnvelopeIntro>
  );
}
