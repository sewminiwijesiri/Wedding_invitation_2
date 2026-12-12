import Image from "next/image";
import mandalaImg from "../../public/images/mandala.png";
import { EnvelopeIntroWrapper } from "@/components/EnvelopeIntro";
import { BackgroundMusicProvider } from "@/components/BackgroundMusic";
import { LanguageProvider, LanguageToggle } from "@/components/LanguageProvider";
import { PortraitBackdrop } from "@/components/PortraitBackdrop";
import { WeddingHero } from "@/components/WeddingHero";
import { CountdownSection } from "@/components/CountdownSection";
import { CeremonySchedule } from "@/components/CeremonySchedule";
import { VenueSection } from "@/components/VenueSection";
import { RsvpSection } from "@/components/RsvpSection";
import { WeddingFooter } from "@/components/WeddingFooter";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#EFE9DC] text-ink-primary flex justify-center overflow-x-hidden">
      {/* Subtle desktop-only mandala accents outside the mobile card */}
      <Image
        src={mandalaImg}
        alt=""
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none fixed -top-44 -left-44 w-[440px] h-[440px] opacity-[0.14] mix-blend-multiply animate-mandala-gentle"
      />
      <Image
        src={mandalaImg}
        alt=""
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none fixed -bottom-44 -right-44 w-[440px] h-[440px] opacity-[0.14] mix-blend-multiply animate-mandala-gentle-reverse"
      />

      {/* Mobile-view portrait shell (full-width on phones, 430px phone frame on desktop) */}
      <div className="relative w-full max-w-[430px] min-h-screen flex flex-col bg-ivory-bg md:border-x md:border-gold-border/90 md:shadow-[0_24px_80px_-16px_rgba(62,50,28,0.22)]">
        {/* Dreamy full-bleed Joyful Cream Wedding Portrait background */}
        <PortraitBackdrop />

        <LanguageProvider>
          <EnvelopeIntroWrapper>
            <LanguageToggle />
            <BackgroundMusicProvider>
              <main className="relative z-10 flex-1">
                <WeddingHero />
                <CountdownSection />
                <CeremonySchedule />
                <VenueSection />
                <RsvpSection />
              </main>
              <div className="relative z-10">
                <WeddingFooter />
              </div>
            </BackgroundMusicProvider>
          </EnvelopeIntroWrapper>
        </LanguageProvider>
      </div>
    </div>
  );
}
