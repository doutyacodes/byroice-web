"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import { WORK_GROUPS, WORK_INTRO, type WorkGroup, type WorkProject } from "@/lib/ourWork";

type FilterValue = "all" | "create" | "transform" | "revive";

const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";
const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,5vw,4.5rem)]";

interface NumberedProject extends WorkProject {
  numberLabel: string;
}

interface IndexedGroup {
  id: Exclude<FilterValue, "all">;
  group: WorkGroup;
  projects: NumberedProject[];
}

function buildIndexedGroups(groups: WorkGroup[]): IndexedGroup[] {
  let counter = 0;
  return groups.map((group) => ({
    id: group.name.toLowerCase() as Exclude<FilterValue, "all">,
    group,
    projects: group.projects.map((project) => {
      counter += 1;
      return {
        ...project,
        numberLabel: String(counter).padStart(2, "0"),
      };
    }),
  }));
}

const INDEXED_GROUPS = buildIndexedGroups(WORK_GROUPS);
const TOTAL_COUNT = INDEXED_GROUPS.reduce((sum, entry) => sum + entry.projects.length, 0);

function ProjectCard({ project }: { project: NumberedProject }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[52px] border border-white/12 bg-black p-8 text-white shadow-xl shadow-black/20 transition-colors hover:border-[#FFE100]/45 sm:p-9">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
            {project.numberLabel}
          </span>
          <div className="flex items-center gap-2">
            {project.ongoing && (
              <span className="rounded-full bg-[#FFE100] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black">
                Ongoing
              </span>
            )}
            {project.confidential && (
              <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                Confidential
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-6 text-xl font-extralight leading-snug tracking-[0.02em] text-white sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-4 text-[15px] leading-relaxed text-white/70">{project.description}</p>
      </div>

      <div className="mt-7 border-t border-white/12 pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">
          {project.tags.join(" | ")}
        </p>
      </div>
    </article>
  );
}

/**
 * Interactive portfolio grid mirroring Thoma Bravo's dark-editorial filter bar
 * across ByRoice's alternating Warm Grey and Black mandate sections.
 */
export default function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleGroups = useMemo(
    () =>
      activeFilter === "all"
        ? INDEXED_GROUPS
        : INDEXED_GROUPS.filter((entry) => entry.id === activeFilter),
    [activeFilter],
  );

  const visibleCount = useMemo(
    () => visibleGroups.reduce((sum, entry) => sum + entry.projects.length, 0),
    [visibleGroups],
  );

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All Mandates", count: TOTAL_COUNT },
    ...INDEXED_GROUPS.map((entry) => ({
      value: entry.id,
      label: entry.group.name,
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
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter mandates by pillar">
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
              {String(TOTAL_COUNT).padStart(2, "0")} engagements
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Mandate Sections */}
      {visibleGroups.map((entry, groupIndex) => {
        const isWarm = groupIndex % 2 === 0;
        const gridCols =
          entry.projects.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3";

        return (
          <section
            key={entry.id}
            id={entry.id}
            className={`scroll-mt-24 overflow-hidden py-24 lg:scroll-mt-28 lg:py-32 ${
              isWarm ? `${WARM} ${WARM_CORNERS}` : "bg-black text-white"
            }`}
          >
            <div className={`${SECTION} mx-auto max-w-[1600px]`}>
              <div className="mb-14 flex flex-col justify-between gap-6 border-b border-current/15 pb-8 lg:flex-row lg:items-end">
                <Reveal>
                  <SectionLabel tone={isWarm ? "dark" : "light"}>
                    Pillar {String(INDEXED_GROUPS.findIndex((g) => g.id === entry.id) + 1).padStart(2, "0")} —{" "}
                    {String(entry.projects.length).padStart(2, "0")} Mandates
                  </SectionLabel>
                  <h2 className={`${H2} mt-5 ${isWarm ? "text-black" : "text-white"}`}>
                    {entry.group.name}
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <Link
                    href={entry.group.href}
                    className={`group inline-flex items-center gap-4 rounded-full py-2 pl-7 pr-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                      isWarm
                        ? "bg-black text-white hover:bg-black/85"
                        : "bg-white text-black hover:bg-white/90"
                    }`}
                  >
                    About {entry.group.name} mandates
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              </div>

              <div className={`grid grid-cols-1 gap-6 ${gridCols}`}>
                {entry.projects.map((project, index) => (
                  <Reveal key={project.numberLabel} delay={Math.min(index * 0.04, 0.24)} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
