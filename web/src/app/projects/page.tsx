import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/home/CTABand";
import { ProjectDeck } from "@/components/home/ProjectDeck";
import { FieldTrackSection } from "@/components/projects/FieldTrackSection";
import { SentioShowcase } from "@/components/projects/SentioShowcase";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects, Products & Systems",
  description:
    "Infrastructure supply engagements with India's leading contractors, the Sentio Mind wellbeing app by SGRG Technologies, and FieldTrack Pro, the field system behind SGRG distribution.",
};

const parts = [
  {
    href: "#infrastructure",
    title: "Infrastructure",
    detail: `${projects.length} supply engagements`,
  },
  {
    href: "#sentio-mind",
    title: "Sentio Mind",
    detail: "Our wellbeing app",
  },
  {
    href: "#fieldtrack",
    title: "FieldTrack Pro",
    detail: "Our field team's system",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero bg-mesh-dark relative overflow-hidden">
        <Image
          src="/images/page-header-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="container relative z-10">
          <Reveal>
            <h1 className="text-display-lg mb-4 max-w-[16em] text-white">
              Roads, Apps and the Systems Behind Them
            </h1>
            <p className="text-body-lg max-w-2xl leading-relaxed text-white/80">
              Material supply for India&apos;s major contractors, a wellbeing
              app of our own, and the technology that keeps our field teams on
              track.
            </p>
            <nav aria-label="On this page" className="mt-9">
              <ul className="grid border-t border-white/25 sm:grid-cols-3">
                {parts.map((part) => (
                  <li
                    key={part.href}
                    className="max-sm:border-b max-sm:border-white/15"
                  >
                    <a
                      href={part.href}
                      className="group flex items-center justify-between gap-4 py-4 text-white sm:mr-8"
                    >
                      <span>
                        <span className="block text-[19px] font-semibold leading-tight transition-colors group-hover:text-[var(--color-brand-amber)]">
                          {part.title}
                        </span>
                        <span className="mt-1 block text-[15px] leading-snug text-white/75">
                          {part.detail}
                        </span>
                      </span>
                      <ArrowDown
                        aria-hidden
                        className="h-5 w-5 flex-shrink-0 text-[var(--color-brand-orange)] transition-transform duration-300 group-hover:translate-y-1"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </section>

      <div id="infrastructure" className="scroll-mt-16">
        <ProjectDeck isFullPage={true} />
      </div>

      <SentioShowcase />

      <FieldTrackSection context="projects" />

      <CTABand
        eyebrow="Work With Us"
        title="Have a Project in Mind?"
        description="Materials, transport, distribution, staffing or technology. Tell us the scope and we will show you how we would run it."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact?topic=quote"
      />
    </>
  );
}
