import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";
import Text from "@/components/ui/Text";

export default function HeroSection() {
  return (
    <Section id="hero">
      <div className="flex max-w-2xl flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        <Heading level={1}>
          Medical billing services that show you where every dollar went.
        </Heading>

        <Text size="lg">
          Medbillz follows up and recovers for independent practices in every
          specialty. Every week you get a report that explains each denied
          claim, what we did about it and where it stands now.
        </Text>

        <Button className="w-full sm:w-auto">Find My Missing Revenue</Button>
      </div>
    </Section>
  );
}
