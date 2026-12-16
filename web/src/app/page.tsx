import { Hero } from "@/components/home/Hero";
import { OperationsTicker } from "@/components/home/OperationsTicker";
import { StatsBand } from "@/components/home/StatsBand";
import { CompanyEcosystem } from "@/components/home/CompanyEcosystem";
import { CorridorMap } from "@/components/home/CorridorMap";
import { Ecosystem } from "@/components/home/Ecosystem";
import { ProjectDeck } from "@/components/home/ProjectDeck";
import { PartnerGrid } from "@/components/home/PartnerGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { TeamSection } from "@/components/home/TeamSection";
import { CTABand } from "@/components/home/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <OperationsTicker />
      <StatsBand />
      <CompanyEcosystem />
      <CorridorMap />
      <Ecosystem />
      <ProjectDeck />
      <PartnerGrid />
      <Testimonials />
      <TeamSection />
      <CTABand />
    </>
  );
}
