"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Play, Users, User } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { VideoModal } from "@/components/ui/VideoModal";

type FilterKey = "all" | "independent" | "collaborative";

const coverBackdropBySlug: Record<string, string> = {
  "we-r-cakies": "bg-[#FAF6F4]",
  "focus-fitness": "bg-[#0B0B0D]",
  dormassign: "bg-[#F2F5F8]",
  "smart-greenhouse": "bg-[#1C1B19]",
};

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeVideoProject, setActiveVideoProject] =
    useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "independent") return !project.isGroupProject;
    if (filter === "collaborative") return project.isGroupProject;
    return true;
  });

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All Work", count: projectsData.length },
    {
      key: "independent",
      label: "Independent",
      count: projectsData.filter((p) => !p.isGroupProject).length,
    },
    {
      key: "collaborative",
      label: "Collaborative",
      count: projectsData.filter((p) => p.isGroupProject).length,
    },
  ];

  return (
    <section
      id="work"
      className="bg-[#F4F3F0] text-[#242424] py-20 sm:py-24 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured projects."
              subtitle="A collection of independent and collaborative projects that turn real-world challenges into practical digital solutions."
              theme="light"
            />
          </Reveal>

          <Reveal delay={0.06} className="shrink-0">
            <div
              role="group"
              aria-label="Filter projects by collaboration type"
              className="inline-flex flex-wrap items-center gap-6 border-b border-[#D9D7D2] max-w-full"
            >
              {filters.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={active}
                    className={`relative pb-3 text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${active
                      ? "text-[#161513]"
                      : "text-[#49443D]/75 hover:text-[#161513]"
                      }`}
                  >
                    <span>
                      {item.label} ({item.count})
                    </span>
                    {active ? (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "project-filter-pill"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#A88B65]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {filteredProjects.map((project, index) => {
            const coverBackdrop =
              coverBackdropBySlug[project.slug] ?? "bg-[#29241F]";

            return (
              <Reveal key={project.slug} delay={index * 0.05} className="h-full">
                <article className="h-full rounded-[24px] bg-[#FFFFFF] border border-[#D9D7D2]/80 shadow-[0_10px_32px_-16px_rgba(22,21,19,0.08)] transition-[transform,box-shadow,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#A88B65]/80 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_22px_52px_-18px_rgba(22,21,19,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 p-5 sm:p-7 flex flex-col group">
                  {/* 1. Browser-Style Project Screenshot */}
                  <div className="rounded-2xl overflow-hidden border border-[#D9D7D2]/75 bg-[#FAF9F6] shadow-[0_6px_20px_-12px_rgba(22,21,19,0.1)]">
                    {/* Minimal Browser Header */}
                    <div className="px-3.5 py-2.5 bg-[#FAF9F6] border-b border-[#D9D7D2]/65 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#D9D7D2]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C6A477]/65" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A88B65]/50" />
                      </div>

                      <span className="min-w-0 truncate px-3 py-0.5 rounded-full bg-[#FFFFFF] border border-[#D9D7D2]/60 text-[11.5px] font-medium text-[#49443D]">
                        {project.name}
                      </span>

                      <div className="shrink-0 min-w-[52px] flex justify-end">
                        {project.demoVideo ? (
                          <button
                            type="button"
                            onClick={() => setActiveVideoProject(project)}
                            aria-label={`Play demo video for ${project.name}`}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#161513] text-[#C6A477] hover:bg-[#29241F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                          >
                            <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                            <span>Demo</span>
                          </button>
                        ) : project.demoLink ? (
                          <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.name} demo`}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#161513] text-[#C6A477] hover:bg-[#29241F] hover:text-[#FFFFFF] transition-colors"
                          >
                            <span>Visit</span>
                            <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* 16:9 Screenshot */}
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={project.title}
                      className={`relative block aspect-video w-full overflow-hidden ${coverBackdrop}`}
                    >
                      <Image
                        src={project.posterImage}
                        alt={project.posterAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, (max-width: 1320px) 46vw, 590px"
                        className="object-contain object-center transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </Link>
                  </div>

                  {/* 2. Project Category & Collaboration Context */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#6E5637]">
                      <span className="tabular-nums text-[#161513]">
                        {project.order}
                      </span>
                      <span aria-hidden="true" className="text-[#A88B65]">
                        /
                      </span>
                      <span>{project.type}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#49443D]">
                      {project.isGroupProject ? (
                        <Users className="w-3.5 h-3.5 text-[#6E5637]" aria-hidden="true" />
                      ) : (
                        <User className="w-3.5 h-3.5 text-[#6E5637]" aria-hidden="true" />
                      )}
                      <span>
                        {project.isGroupProject
                          ? "Group Project"
                          : "Independent"}
                      </span>
                    </span>
                  </div>

                  {/* 3. Bold Project Title with Arrow Icon on the Right */}
                  <h3 className="mt-2.5 font-display font-bold text-[1.35rem] sm:text-[1.55rem] tracking-[-0.02em] leading-[1.22] text-[#161513]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title flex items-center justify-between gap-3 hover:text-[#6E5637] transition-colors duration-200"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight
                        className="w-5 h-5 shrink-0 text-[#6E5637] group-hover/title:text-[#161513] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>

                  {/* 4. Existing Project Description */}
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#49443D] flex-1">
                    {project.shortDescription}
                  </p>

                  {/* 5. Subtle Horizontal Divider + 6. Tech Stack Tags + 7. Action Buttons */}
                  <div className="mt-6 pt-5 border-t border-[#D9D7D2]/70">
                    {/* 6. Rounded Technology Stack Tags */}
                    <ul className="flex flex-wrap items-center gap-2">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1 rounded-full text-[12.5px] font-medium bg-[#F4F3F0] border border-[#D9D7D2]/65 text-[#242424]"
                        >
                          {tech}
                        </li>
                      ))}
                      {project.techStack.length > 4 ? (
                        <li className="px-1.5 py-1 text-[12.5px] font-medium text-[#6E5637]">
                          +{project.techStack.length - 4} more
                        </li>
                      ) : null}
                    </ul>

                    {/* 7. Existing Project Action Buttons */}
                    <div className="mt-5 pt-4 border-t border-[#D9D7D2]/45 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                      >
                        <span>View Project</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </Link>

                      {project.demoVideo ? (
                        <button
                          type="button"
                          onClick={() => setActiveVideoProject(project)}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#6E5637] hover:text-[#161513] underline decoration-[#A88B65]/45 underline-offset-4 hover:decoration-[#161513] transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>Watch Demo</span>
                        </button>
                      ) : project.demoLink ? (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#6E5637] hover:text-[#161513] underline decoration-[#A88B65]/45 underline-offset-4 hover:decoration-[#161513] transition-colors"
                        >
                          <span>View Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <VideoModal
        isOpen={Boolean(activeVideoProject)}
        onClose={() => setActiveVideoProject(null)}
        title={activeVideoProject?.title ?? ""}
        videoSrc={activeVideoProject?.demoVideo ?? ""}
        posterSrc={activeVideoProject?.posterImage}
      />
    </section>
  );
}
