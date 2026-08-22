import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/home/CTABand";
import { ProjectDeck } from "@/components/home/ProjectDeck";

export const metadata: Metadata = {
  title: "Projects & Engagements",
  description:
    "SGRG Group's verified track record of infrastructure supply engagements with India's premier EPC and highway contractors.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-mesh-dark relative overflow-hidden">
        <Image
          src="/images/page-header-bg.jpg"
          alt="SGRG Projects"
          fill
          className="object-cover"
          priority
        />
        <div className="container relative z-10">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-3">
              Infrastructure Portfolio
            </span>
            <h1 className="text-display-lg text-white mb-4 font-bold">
              Key Infrastructure Engagements
            </h1>
            <p className="text-body-lg text-white/80 max-w-2xl leading-relaxed">
              Trusted supply chain partnerships with India&apos;s largest
              infrastructure contractors — delivering materials and logistics at
              scale across mega highway, bridge, and civil infrastructure scopes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filterable Project Deck with Modal */}
      <ProjectDeck isFullPage={true} />

      <CTABand />
    </>
  );
}
