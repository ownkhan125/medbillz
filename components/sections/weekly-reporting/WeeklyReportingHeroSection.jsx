import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";
import YouTubeVideo from "@/components/ui/YouTubeVideo";

export default function WeeklyReportingHeroSection() {
  return (
    <PageHero
      title={
        <>
          A weekly billing report that tells you{" "}
          <GlitchText className="heading-accent">exactly where your money is</GlitchText>
        </>
      }
      media={
        <figure className="hero-video" data-build="frame">
          <YouTubeVideo
            id="tVVB7y0gMOo"
            title="Hashim walks through a real report"
            poster="/images/weekly-reporting/weekly-report-video.jpg"
          />
          <figcaption className="hero-video-caption" data-build="text">
            Hashim walks through a real report
          </figcaption>
        </figure>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Most billing companies send a monthly summary of totals. Every week, Medbillz sends a claim-by-claim report:
        why each claim was denied or rejected, what we did to get it reprocessed, and its status today. Nothing is
        hidden, and nothing waits on a missed email.
      </Text>
    </PageHero>
  );
}
