"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { projects, PROJECT_SECTORS, Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { motionConfig } from "@/lib/motion";
import { ArrowRight, Eye, Calendar, X, CheckCircle2 } from "lucide-react";

const ALL = "All Engagements";
const sectors = [ALL, ...PROJECT_SECTORS];

export function ProjectDeck({ isFullPage = false }: { isFullPage?: boolean }) {
  const [selectedSector, setSelectedSector] = useState<string>(ALL);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const displayList = useMemo(() => {
    const filtered =
      selectedSector === ALL
        ? projects
        : projects.filter((p) => p.sector === selectedSector);
    // The home page shows a teaser; the Projects page shows everything.
    return isFullPage ? filtered : filtered.slice(0, 6);
  }, [selectedSector, isFullPage]);

  const countFor = (sector: string) =>
    sector === ALL
      ? projects.length
      : projects.filter((p) => p.sector === sector).length;

  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Verified Track Record"
            title="Signature Infrastructure Partnerships"
            description="Proven material supply and heavy logistics execution for India's leading EPC and highway contractors."
          />
        </Reveal>

        {/* Sector Tabs */}
        <LayoutGroup id="project-sectors">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {sectors.map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  aria-pressed={active}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-semibold transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "text-[var(--color-body)] hover:text-[var(--color-brand-navy)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sector-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-brand-navy)] shadow-lg shadow-[var(--color-brand-navy)]/20"
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 rounded-full bg-[var(--color-surface)] transition-colors duration-300 hover:bg-[var(--color-line)]" />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {sector}
                    <span
                      className={`text-[11px] tabular-nums ${
                        active
                          ? "text-[var(--color-brand-amber)]"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {countFor(sector)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Project Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayList.map((project, idx) => (
              <motion.div
                key={project.client}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                transition={{
                  duration: 0.4,
                  ease: motionConfig.ease,
                  // Cap the cascade so a full-set swap never drags.
                  delay: Math.min(idx, 5) * 0.035,
                }}
              >
              <div className="group relative rounded-3xl overflow-hidden bg-white border border-[var(--color-line)] shadow-xs transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--color-brand-navy)]/10 hover:-translate-y-1.5 flex flex-col h-full">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface)]">
                  <Image
                    src={project.image}
                    alt={project.client}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Value Pill */}
                  <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[var(--color-brand-navy)]/90 backdrop-blur-md border border-white/15 text-[var(--color-brand-amber)] font-bold text-[13px]">
                    ₹{project.value}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-brand-orange)]">
                      {project.sector}
                    </span>
                    <h3 className="text-h4 text-[var(--color-brand-navy)] font-bold mt-1.5 mb-2 group-hover:text-[var(--color-brand-orange)] transition-colors">
                      {project.client}
                    </h3>
                    <div className="flex items-center gap-2 text-[13px] text-[var(--color-muted)] mb-4">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-brand-orange)]" />
                      <span>Engagement: {project.duration}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[var(--color-surface)] text-[var(--color-brand-navy)] text-[13px] font-semibold flex items-center justify-center gap-2 group-hover:bg-[var(--color-brand-navy)] group-hover:text-white transition-all duration-300"
                  >
                    <Eye className="w-3.5 h-3.5" /> Quick View Scope
                  </button>
                </div>
              </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {displayList.length === 0 && (
          <p className="text-center text-[15px] text-[var(--color-muted)] py-12">
            No engagements listed under this category yet.
          </p>
        )}

        {!isFullPage && (
          <Reveal className="text-center mt-12">
            <Link href="/projects" className="btn btn-ghost inline-flex items-center gap-2">
              View All Verified Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        )}

        {/* Project Case Study Drawer / Modal */}
        <AnimatePresence>
          {activeModalProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveModalProject(null)}
                className="absolute inset-0 bg-black/75 backdrop-blur-xs"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl z-10 p-6 md:p-8"
              >
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-brand-navy)] hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-[var(--color-line)]">
                  <Image
                    src={activeModalProject.image}
                    alt={activeModalProject.client}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[var(--color-brand-navy)] text-[var(--color-brand-amber)] font-bold text-[12px]">
                    ₹{activeModalProject.value}
                  </div>
                </div>

                <span className="text-eyebrow text-[var(--color-brand-orange)] block mb-1">
                  {activeModalProject.sector}
                </span>
                <h3 className="text-h3 text-[var(--color-brand-navy)] font-bold mb-4">
                  {activeModalProject.client}
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[var(--color-surface)]">
                    <div className="text-[11px] text-[var(--color-muted)] uppercase font-semibold">Scope Value</div>
                    <div className="text-[16px] font-bold text-[var(--color-brand-orange)]">₹{activeModalProject.value}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--color-surface)]">
                    <div className="text-[11px] text-[var(--color-muted)] uppercase font-semibold">Duration</div>
                    <div className="text-[16px] font-bold text-[var(--color-brand-navy)]">{activeModalProject.duration}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 mb-6 text-[14px] text-[var(--color-body)] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-brand-orange)] flex-shrink-0" />
                  <span>{activeModalProject.scope}</span>
                </div>

                <Link
                  href="/contact"
                  className="btn btn-primary w-full text-center text-[13px] py-3 flex items-center justify-center gap-2"
                  onClick={() => setActiveModalProject(null)}
                >
                  Inquire For Similar Infrastructure Scope
                </Link>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
