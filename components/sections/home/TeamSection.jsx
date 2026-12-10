import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TeamMember from "@/components/sections/home/team/TeamMember";
import TeamStage from "@/components/sections/home/team/TeamStage";

export default function TeamSection() {
  return (
    <Panel id="team" tone="light">
      <Container>
        <SectionHeader
          eyebrow="The people behind Medbillz"
          title={
            <>
              You’ll know who’s handling <span className="heading-accent">your money.</span>
            </>
          }
        />

        <BuildOnScroll className="mt-12 lg:mt-16">
          <TeamStage>
            <TeamMember
              photo="/images/team/hashim-nadeem.png"
              name="Hashim Nadeem"
              role="Co-Founder & President"
              link="https://www.linkedin.com/in/hashim-nadeem-73286b200/"
              linkLabel="Hashim on LinkedIn →"
            >
              Hashim runs client relationships at Medbillz. He’s the person on your weekly calls, walking through
              every denial and what the team did about it, until the reports speak for themselves.
            </TeamMember>
            <TeamMember
              photo="/images/team/usama-aftab.jpg"
              name="Usama Aftab"
              role="Co-Founder & Director of Operations"
            >
              Usama built Medbillz’s operations step by step: the billing and A/R teams, the workflows and the weekly
              reporting system our clients rely on. If anything ever needs escalating, clients reach him directly.
            </TeamMember>
            <TeamMember
              photo="/images/team/asmara-khan.jpg"
              name="Asmara Khan"
              role="Director Business Development"
            >
              Asmara leads growth and partnerships at Medbillz, connecting independent practices with the right
              billing solution for their specialty and volume. She guides every new client through the free audit and
              onboarding, so the first conversation already maps to a recovery plan.
            </TeamMember>
          </TeamStage>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
