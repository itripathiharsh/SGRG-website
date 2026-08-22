"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, staggerChild } from "@/components/motion/Reveal";
import { ArrowRight } from "lucide-react";

export function ProjectsGallery() {
  const featured = projects.slice(0, 4);

  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Key Engagements"
            title="Trusted by India's Largest Contractors"
            description="Our infrastructure partnerships span the nation's most ambitious projects — from mega highways to urban development initiatives."
          />
        </Reveal>

        <Stagger className="grid md:grid-cols-2 gap-6 mt-4">
          {featured.map((project) => (
            <motion.div key={project.client} variants={staggerChild}>
              <div className="card group relative overflow-hidden">
                <div className="flex items-start gap-5">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-[var(--color-line)]">
                    <Image
                      src={project.image}
                      alt={project.client}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-h4 text-[var(--color-brand-navy)] mb-1">
                      {project.client}
                    </h4>
                    <div className="flex items-center gap-4 text-[14px]">
                      <span className="text-[var(--color-brand-orange)] font-semibold">
                        ₹{project.value}
                      </span>
                      <span className="text-[var(--color-muted)]">
                        {project.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>

        <Reveal className="text-center mt-10">
          <Link
            href="/projects"
            className="btn btn-ghost inline-flex items-center gap-2"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
