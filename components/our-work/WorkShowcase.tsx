"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import { OUR_WORK, type WorkProject } from "@/lib/ourWork";
import { FEATURED_CASE_STUDY as FEATURED } from "@/lib/caseStudies";

const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";
const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,5vw,4.5rem)]";

interface NumberedProject extends WorkProject {
  numberLabel: string;
}

/** Service order follows the Services menu (Assessment, Strategy, Execution). */
const SERVICE_ORDER = ["Audit", "Advisory", "Create", "Transform", "Revive", "Manage"];
const SOLUTION_ORDER = [
  "Real Estate",
  "Software & AI",
  "Market Entry & GCC",
  "Food & Beverage",
  "Sports, Media & Entertainment",
  "Other Sectors",
];
type Status = "Ongoing" | "Completed";

const parts = (p: WorkProject) => p.category.split("|").map((x) => x.trim());
const solutionOf = (p: WorkProject) => parts(p)[0];
const serviceOf = (p: WorkProject) => parts(p)[1];

function FilterGroup({
  label,
  options,
  value,
  onChange,
  counts,
}: {
  label: string;
  options: string[];
  value: string | null;
  onChange: (v: string | null) => void;
  counts: Record<string, number>;
}) {
  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
      active
        ? "border-black bg-black text-white"
        : "border-black/30 text-black/80 hover:border-black hover:text-black"
    }`;
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <span className="w-24 shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black/70">
        {label}
      </span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={pill(value === null)}>
          All
        </button>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(value === o ? null : o)}
            className={pill(value === o)}
          >
            {o} <span className={value === o ? "text-white/70" : "text-black/60"}>{counts[o] ?? 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function LogoSlot({ project }: { project: NumberedProject }) {
  if (project.logo) {
    const surfaceClass =
      project.logoTheme === "light"
        ? "bg-white border-black/10"
        : "bg-neutral-950 border-white/15";

    return (
      <div
        style={project.logoBg ? { backgroundColor: project.logoBg } : undefined}
        className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-2 ${surfaceClass}`}
      >
        <Image
          src={project.logo}
          alt={`${project.title} logo`}
          width={64}
          height={64}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  // No logo: a tile with the project's initials, so every card keeps the same header.
  const initials = project.title
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word) && !/^(and|of|the|for)$/i.test(word))
    .slice(0, 2)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, "").charAt(0).toUpperCase())
    .join("");

  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-xl font-light tracking-wide text-white/70"
    >
      {initials}
    </div>
  );
}

function ProjectCard({ project }: { project: NumberedProject }) {
  const statusText = project.ongoing
    ? "Ongoing"
    : project.completed
      ? "Completed"
      : project.confidential
        ? "Confidential"
        : undefined;

  return (
    <article className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[52px] border border-white/12 bg-black p-8 text-white shadow-xl shadow-black/20 transition-colors hover:border-accent/45 sm:p-10">
      <div>
        {/* Card Header: Logo (when named + designed) + Title + Category */}
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex min-w-0 items-center gap-4">
            <LogoSlot project={project} />
            <div className="min-w-0">
              <h3 className="text-xl font-light tracking-[0.02em] text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.14em] text-white/55">
                {project.category}
              </p>
            </div>
          </div>

          <span className="shrink-0 font-mono text-xs font-bold tracking-[0.2em] text-accent">
            {project.numberLabel}
          </span>
        </div>

        {/* Structured Body: Description & Our Mandate */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              About
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">
              {project.description}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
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
              <span className={project.ongoing ? "font-bold text-accent" : "text-white/90"}>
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
              className="group/link inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-accent"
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
 * The whole portfolio: an introduction, then the numbered project cards on a
 * warm-grey panel. Cards with a logo and website sit alongside text-only cards.
 */
export default function WorkShowcase() {
  const section = OUR_WORK;
  const all: NumberedProject[] = section.projects.map((project, index) => ({
    ...project,
    numberLabel: String(index + 1).padStart(2, "0"),
  }));
  const [service, setService] = useState<string | null>(null);
  const [solution, setSolution] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const statusOf = (p: WorkProject): Status => (p.ongoing ? "Ongoing" : "Completed");
  const projects = all.filter(
    (p) =>
      (!service || serviceOf(p) === service) &&
      (!solution || solutionOf(p) === solution) &&
      (!status || statusOf(p) === status),
  );
  // Counts reflect the other active filters, so a pill never leads to an empty list.
  const countBy = (key: (p: WorkProject) => string, skip: "service" | "solution" | "status") => {
    const out: Record<string, number> = {};
    for (const p of all) {
      if (skip !== "service" && service && serviceOf(p) !== service) continue;
      if (skip !== "solution" && solution && solutionOf(p) !== solution) continue;
      if (skip !== "status" && status && statusOf(p) !== status) continue;
      out[key(p)] = (out[key(p)] ?? 0) + 1;
    }
    return out;
  };
  const present = (order: string[], key: (p: WorkProject) => string) =>
    order.filter((o) => all.some((p) => key(p) === o));
  const filtered = Boolean(service || solution || status);

  return (
    <>
      {/* The mandates (Warm Grey) */}
      <section
        id={section.anchor}
        className={`scroll-mt-24 overflow-hidden py-24 lg:scroll-mt-28 lg:py-32 ${WARM} ${WARM_CORNERS}`}
      >
        <div className={`${SECTION} mx-auto max-w-[1600px]`}>
          <Reveal className="mb-14">
            <Link
              href={`/our-work/${FEATURED.slug}`}
              className="group block rounded-[24px] rounded-tr-[52px] border border-white/12 bg-black p-8 text-white shadow-xl shadow-black/20 transition-colors hover:border-accent/60 sm:p-10 lg:p-12"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Featured Case Study</p>
              <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex items-center gap-5 lg:col-span-4">
                  <div
                    style={{ backgroundColor: "#FFFFFF" }}
                    className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl p-2"
                  >
                    <Image src={FEATURED.logo} alt="" width={64} height={64} className="h-full w-full object-contain" />
                  </div>
                  <h3 className="text-3xl font-light tracking-[0.02em] sm:text-4xl">{FEATURED.title}</h3>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-xl font-light leading-snug text-white sm:text-2xl">{FEATURED.tagline}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-white/75 lg:text-base">{FEATURED.summary}</p>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-white/55">{FEATURED.category}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-accent">
                    Read Case Study
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-current/15 pb-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionLabel tone="dark">
                {filtered
                  ? `${projects.length} of ${all.length} Mandates`
                  : `${String(all.length).padStart(2, "0")} Mandates`}
              </SectionLabel>
              <h2 className={`${H2} mt-5 text-black`}>Selected Mandates</h2>
            </Reveal>
          </div>

          <div className="mb-12 space-y-5">
            <FilterGroup label="Service" options={present(SERVICE_ORDER, serviceOf)} value={service} onChange={setService} counts={countBy(serviceOf, "service")} />
            <FilterGroup label="Solution" options={present(SOLUTION_ORDER, solutionOf)} value={solution} onChange={setSolution} counts={countBy(solutionOf, "solution")} />
            <FilterGroup label="Status" options={["Ongoing", "Completed"]} value={status} onChange={setStatus} counts={countBy(statusOf, "status")} />
            {filtered && (
              <button
                type="button"
                onClick={() => {
                  setService(null);
                  setSolution(null);
                  setStatus(null);
                }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
            <p className="sr-only" aria-live="polite">
              Showing {projects.length} of {all.length} mandates
            </p>
          </div>

          {projects.length === 0 && (
            <p className="py-16 text-center text-lg text-black/70">No mandates match these filters.</p>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {

              return (
                <Reveal
                  key={project.numberLabel}
                  delay={Math.min(index * 0.04, 0.2)}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </Reveal>
              );
            })}
          </div>

          <p className="mt-12 max-w-4xl border-t border-black/15 pt-6 text-sm leading-relaxed text-black/70">
            <span className="font-bold text-black">Status Disclaimer</span> — Project status refers to the progress of ByRoice’s defined mandate and does not necessarily reflect the current operational or commercial status of the business, brand or product. {section.note}
          </p>
        </div>
      </section>
    </>
  );
}
