import { IntroAnimation } from "@/components/intro-animation"
import { HeroSection } from "@/components/hero-section"
import { InvitedBanner } from "@/components/invited-banner"
import { InvitationText } from "@/components/invitation-text"
import { CalendarSection } from "@/components/calendar-section"
import { LocationSection } from "@/components/location-section"
import { Timeline } from "@/components/timeline"
import { DressCode } from "@/components/dress-code"
import { Wishes } from "@/components/wishes"
import { RsvpSection } from "@/components/rsvp-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <IntroAnimation />
      <HeroSection />
      <InvitedBanner />
      <InvitationText />
      <CalendarSection />
      <LocationSection />
      <Timeline />
      <DressCode />
      <Wishes />
      <RsvpSection />

      {/* Footer */}
      <footer className="py-12 text-center">
        <p className="text-muted-foreground text-lg">С любовью, Ваня и Алёна</p>
        <p className="text-muted-foreground/60 text-sm mt-2">2026</p>
      </footer>
    </main>
  )
}
