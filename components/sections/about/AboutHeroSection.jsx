import Image from "next/image";
import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function AboutHeroSection() {
  return (
    <PageHero
      title={
        <>
          Our <GlitchText className="heading-accent">Story</GlitchText>
        </>
      }
      media={
        <figure className="founders-photo" data-build="frame">
          <div className="founders-photo-frame">
            <Image
              src="/images/about/medbillz-founders.jpg"
              alt="Co-founders of Medbillz LLC: Hashim Nadeem (left) and Usama Aftab (right)"
              width={811}
              height={1455}
              sizes="(min-width: 1024px) 30rem, 100vw"
              preload
            />
          </div>
          <figcaption className="founders-photo-caption" data-build="text">
            Co-founders, Medbillz LLC — left: Hashim Nadeem, right: Usama Aftab
          </figcaption>
        </figure>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Medbillz began with something personal. Among our own family and friends, we watched dedicated physicians give
        everything to their patients through long hours, difficult cases and constant pressure, and still not get paid
        what they had earned. Denied claims, underpayments and unresolved accounts were quietly draining practices that
        deserved far better.
      </Text>
      <Text className="hero-lead" data-build="text">
        In 2020, co-founders Usama Aftab and Hashim Nadeem decided to do something about it. We believed providers
        deserved a billing partner who would treat every claim with the same care they give every patient, and who
        would fight for every dollar they had earned.
      </Text>
      <Text className="hero-lead" data-build="text">
        In 2021, we turned that conviction into a company and formally established Medbillz LLC in Pennsylvania. What
        started as a commitment to the physicians closest to us has grown into a full-service revenue cycle management
        partner for practices across specialties and across the United States.
      </Text>
    </PageHero>
  );
}
