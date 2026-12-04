"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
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
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#FFFFFF] border border-[#D9D7D2]/85 p-1 shadow-xs max-w-full"
            >
              {filters.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${active
                      ? "bg-[#161513] text-[#FFFFFF]"
                      : "text-[#49443D] hover:text-[#161513]"
                      }`}
                  >
                    {item.label} ({item.count})
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const coverBackdrop =
              coverBackdropBySlug[project.slug] ?? "bg-[#29241F]";

            return (
              <Reveal key={project.slug} delay={index * 0.05} className="h-full">
                <article className="h-full rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D9D7D2]/85 shadow-[0_8px_28px_-14px_rgba(22,21,19,0.08)] transition-[transform,box-shadow,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#A88B65] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_18px_40px_-14px_rgba(22,21,19,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 flex flex-col justify-between group">
                  <div>
                    {/* 16:9 Contained Project Cover */}
                    <div
                      className={`relative aspect-video w-full overflow-hidden rounded-t-2xl border-b border-[#D9D7D2]/60 ${coverBackdrop}`}
                    >
                      <Image
                        src={project.posterImage}
                        alt={project.posterAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain object-center transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <div className="absolute top-2.5 left-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#161513]/90 text-[#C6A477] tabular-nums backdrop-blur-xs">
                          {project.order}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#FFFFFF]/95 text-[#161513] shadow-xs backdrop-blur-xs">
                          {project.isGroupProject ? (
                            <Users className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <User className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {project.isGroupProject
                              ? "Group Project"
                              : "Independent"}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7">
                      <p className="text-[13px] font-semibold text-[#6E5637]">
                        {project.type}
                      </p>
                      <h3 className="mt-1.5 font-display font-bold text-[1.4rem] sm:text-[1.5625rem] tracking-[-0.02em] leading-[1.2] text-[#161513]">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.68] text-[#49443D] line-clamp-3">
                        {project.shortDescription}
                      </p>

                      <ul className="mt-5 flex flex-wrap items-center gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <li
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[12.5px] font-medium bg-[#F4F3F0] border border-[#D9D7D2]/70 text-[#242424]"
                          >
                            {tech}
                          </li>
                        ))}
                        {project.techStack.length > 4 ? (
                          <li className="px-2 py-1 text-[12.5px] font-medium text-[#6E5637]">
                            +{project.techStack.length - 4} more
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 sm:px-7 py-4 border-t border-[#D9D7D2]/60 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#161513] hover:text-[#6E5637] transition-colors duration-[380ms]"
                    >
                      <span>View Project</span>
                      <span className="inline-flex transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </span>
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
