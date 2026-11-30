import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import { ArrowRightIcon } from "@/components/services/icons";
import { WORK_GROUPS, WORK_INTRO, type WorkProject } from "@/lib/ourWork";

export const metadata: Metadata = {
  title: "Our Work — ByRoice",
  description: WORK_INTRO,
};

// Rows come out even where possible: 3 cards share one row, 12 sit 3 across.
function gridColumns(count: number) {
  if (count === 3) return "xl:grid-cols-3";
  if (count % 3 === 0) return "md:grid-cols-2 xl:grid-cols-3";
  return "md:grid-cols-2";
}

function ProjectCard({ project, number }: { project: WorkProject; number: number }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-[#FFE100]/35 hover:shadow-2xl hover:shadow-[#FFE100]/5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFE100]/10 opacity-30 blur-3xl transition-opacity duration-300 group-hover:opacity-70"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-mono text-sm font-semibold tracking-widest text-[#FFE100]/70">
          {String(number).padStart(2, "0")}
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          {project.ongoing && (
            <span className="rounded-full border border-[#FFE100]/30 bg-[#FFE100]/10 px-3 py-1 text-xs font-medium text-[#FFE100]">
              Ongoing
            </span>
          )}
          {project.confidential && (
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
              Confidential
            </span>
          )}
        </div>
      </div>

      <h3 className="relative mt-5 text-2xl font-semibold text-white">{project.title}</h3>
      <p className="relative mt-2 text-sm font-medium text-white/50">
        {project.tags.join(" | ")}
      </p>
      <p className="relative mt-5 text-[15px] leading-relaxed text-white/70">
        {project.description}
      </p>
    </li>
  );
}

export default function OurWorkPage() {
  // Projects are numbered continuously across the three groups.
  let counter = 0;

  return (
    <div className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        <section className="px-6 pb-8 pt-16 sm:px-10 sm:pt-20 lg:px-24 lg:pt-28">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center text-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-[#FFE100]/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
                Our Work
              </span>
              <span className="h-px w-8 bg-[#FFE100]/50" />
            </div>
            <h1 className="mt-8 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              Our Work
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {WORK_INTRO}
            </p>
          </div>
        </section>

        {WORK_GROUPS.map((group, groupIndex) => (
          <section
            key={group.name}
            id={group.name.toLowerCase()}
            className={`scroll-mt-28 px-6 py-20 sm:px-10 lg:scroll-mt-32 lg:px-24 lg:py-24 ${
              groupIndex % 2 === 0 ? "" : "bg-white/[0.01]"
            }`}
          >
            <div className="mx-auto max-w-[1600px]">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {group.name}
                </h2>
                <Link
                  href={group.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFE100]/80 transition-colors hover:text-[#FFE100]"
                >
                  About {group.name} mandates
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <ul className={`mt-12 grid grid-cols-1 gap-6 ${gridColumns(group.projects.length)}`}>
                {group.projects.map((project) => (
                  <ProjectCard key={project.title} project={project} number={++counter} />
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
