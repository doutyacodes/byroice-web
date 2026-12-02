"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import {
  WORK_INTRO,
  WORK_SECTIONS,
  type MandateGroupId,
  type WorkProject,
  type WorkSection,
} from "@/lib/ourWork";

type FilterValue = "all" | MandateGroupId;

const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";
const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,5vw,4.5rem)]";

interface NumberedProject extends WorkProject {
  numberLabel: string;
}

interface IndexedSection {
  section: WorkSection;
  projects: NumberedProject[];
}

function buildIndexedSections(sections: WorkSection[]): IndexedSection[] {
  let counter = 0;
  return sections.map((section) => ({
    section,
    projects: section.projects.map((project) => {
      counter += 1;
      return {
        ...project,
        numberLabel: String(counter).padStart(2, "0"),
      };
    }),
  }));
}

const INDEXED_SECTIONS = buildIndexedSections(WORK_SECTIONS);
const TOTAL_COUNT = INDEXED_SECTIONS.reduce((sum, entry) => sum + entry.projects.length, 0);

function LogoSlot({ project }: { project: NumberedProject }) {
  if (project.logo) {
    const surfaceClass =
      project.logoTheme === "light"
        ? "bg-white border-black/10"
        : "bg-neutral-950 border-white/15";

    return (
      <div
        className={`relative flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-2.5 sm:w-32 ${surfaceClass}`}
      >
        <Image
          src={project.logo}
          alt={`${project.title} logo`}
          width={160}
          height={64}
          className="h-full w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-16 w-20 shrink-0 flex-col items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-2 text-center">
      <span className="truncate text-[11px] font-semibold tracking-wide text-white">
        {project.title}
      </span>
      <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
        Logo space
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: NumberedProject }) {
  const showLogo = Boolean(project.logo || project.hasLogoSlot);
  const statusText = project.ongoing
    ? "Ongoing"
    : project.confidential
      ? "Confidential"
      : undefined;

  return (
    <article className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[52px] border border-white/12 bg-black p-8 text-white shadow-xl shadow-black/20 transition-colors hover:border-[#FFE100]/45 sm:p-10">
      <div>
        {/* Card Header: Logo (when named + designed) + Title + Category */}
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex min-w-0 items-center gap-4">
            {showLogo && <LogoSlot project={project} />}
            <div className="min-w-0">
              <h3 className="text-xl font-light tracking-[0.02em] text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.14em] text-white/55">
                {project.category}
              </p>
            </div>
          </div>

          <span className="shrink-0 font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
            {project.numberLabel}
          </span>
        </div>

        {/* Structured Body: Description & Our Mandate */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE100]">
              Description
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">
              {project.description}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE100]">
              Our Mandate
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">
              {project.mandate}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Metadata: Status & Optional Website Link */}
      {(statusText || project.website) && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          {statusText ? (
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/65">
              Status:{" "}
              <span className={project.ongoing ? "font-bold text-[#FFE100]" : "text-white/90"}>
                {statusText}
              </span>
            </p>
          ) : (
            <span />
          )}

          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#FFE100]"
            >
              <span>Visit Website</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/link:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

/**
 * Interactive Our Work portfolio showcase organised under Client Mandate and
 * Independent Mandate with structured Description, Our Mandate, and Logo slots.
 */
export default function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleSections = useMemo(
    () =>
      activeFilter === "all"
        ? INDEXED_SECTIONS
        : INDEXED_SECTIONS.filter((entry) => entry.section.id === activeFilter),
    [activeFilter],
  );

  const visibleCount = useMemo(
    () => visibleSections.reduce((sum, entry) => sum + entry.projects.length, 0),
    [visibleSections],
  );

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All Mandates", count: TOTAL_COUNT },
    ...INDEXED_SECTIONS.map((entry) => ({
      value: entry.section.id,
      label: entry.section.heading,
      count: entry.projects.length,
    })),
  ];

  return (
    <>
      {/* Overview + Portfolio Filter Bar (Black) */}
      <section id="mandates" className={`${SECTION} scroll-mt-24 py-24 lg:py-32`}>
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <SectionLabel>Mandate Portfolio</SectionLabel>
          </Reveal>
          <ScrollRevealText
            text={WORK_INTRO}
            className="mt-8 max-w-6xl font-extralight leading-[1.2] text-white text-[clamp(1.6rem,3.3vw,3rem)]"
          />

          <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter mandates by category">
              {filterOptions.map((option) => {
                const isSelected = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(option.value)}
                    className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                      isSelected
                        ? "bg-[#FFE100] text-black"
                        : "border border-white/20 bg-white/[0.03] text-white/80 hover:border-[#FFE100]/60 hover:text-white"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-black/70" : "text-white/45"
                      }`}
                    >
                      {String(option.count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
              Showing {String(visibleCount).padStart(2, "0")} of{" "}
              {String(TOTAL_COUNT).padStart(2, "0")} mandates
            </p>
          </div>
        </div>
      </section>

      {/* Client Mandate & Independent Mandate Sections */}
      {visibleSections.map((entry, sectionIndex) => {
        const isWarm = sectionIndex % 2 === 0;

        return (
          <section
            key={entry.section.id}
            id={entry.section.anchor}
            className={`scroll-mt-24 overflow-hidden py-24 lg:scroll-mt-28 lg:py-32 ${
              isWarm ? `${WARM} ${WARM_CORNERS}` : "bg-black text-white"
            }`}
          >
            <div className={`${SECTION} mx-auto max-w-[1600px]`}>
              <div className="mb-14 flex flex-col justify-between gap-6 border-b border-current/15 pb-8 lg:flex-row lg:items-end">
                <Reveal>
                  <SectionLabel tone={isWarm ? "dark" : "light"}>
                    {String(entry.projects.length).padStart(2, "0")} Mandates
                  </SectionLabel>
                  <h2 className={`${H2} mt-5 ${isWarm ? "text-black" : "text-white"}`}>
                    {entry.section.heading}
                  </h2>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {entry.projects.map((project, index) => {
                  const isLastOdd =
                    index === entry.projects.length - 1 && entry.projects.length % 2 === 1;

                  return (
                    <Reveal
                      key={project.numberLabel}
                      delay={Math.min(index * 0.04, 0.2)}
                      className={`h-full ${isLastOdd ? "lg:col-span-2" : ""}`}
                    >
                      <ProjectCard project={project} />
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
