import GlitchText from "@/components/animations/GlitchText";
import BookingButton from "@/components/ui/BookingButton";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function ThankYouHeroSection() {
  return (
    <PageHero
      title={
        <>
          Thanks, <GlitchText className="heading-accent">we’ve got your request</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        A billing specialist will reach out within 1 business hour to set up secure access for your audit. Want to talk
        sooner? Book a 15-minute call.
      </Text>
      <BookingButton variant="accent" className="w-full sm:w-auto" data-build="fill">
        Book a 15-minute call
      </BookingButton>
    </PageHero>
  );
}
