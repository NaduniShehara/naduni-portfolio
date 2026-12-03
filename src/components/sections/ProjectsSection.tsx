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
              eyebrow="Selected Engineering Work"
              title="BUILT TO SOLVE."
              subtitle="A collection of independent and collaborative projects that turn real-world challenges into practical digital solutions."
              theme="light"
            />
          </Reveal>

          <Reveal delay={0.06} className="shrink-0">
            <div
              role="group"
              aria-label="Filter projects by collaboration type"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-[#D9D7D2]/80 p-1.5 shadow-xs max-w-full"
            >
              {filters.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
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
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05} className="h-full">
              <article className="h-full rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D9D7D2]/80 shadow-[0_10px_32px_-16px_rgba(22,21,19,0.08)] hover:border-[#A88B65]/70 hover:shadow-[0_20px_44px_-16px_rgba(22,21,19,0.14)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  {/* 16:10 Project Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161513]">
                    <Image
                      src={project.posterImage}
                      alt={project.posterAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161513]/40 via-transparent to-transparent"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold bg-[#161513]/88 text-[#C6A477] backdrop-blur-xs">
                        {project.order}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold bg-[#FFFFFF]/92 text-[#161513] backdrop-blur-xs">
                        {project.isGroupProject ? (
                          <Users className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <User className="w-3 h-3" aria-hidden="true" />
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
                  <div className="p-7 sm:p-8">
                    <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#6E5637]">
                      {project.type}
                    </p>
                    <h3 className="mt-2 font-display font-bold uppercase text-3xl sm:text-[2.05rem] tracking-[-0.01em] leading-[1.05] text-[#161513]">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[#49443D] line-clamp-3">
                      {project.shortDescription}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#F4F3F0] text-[#49443D]"
                        >
                          {tech}
                        </li>
                      ))}
                      {project.techStack.length > 5 ? (
                        <li className="px-2 py-1 text-[11px] font-medium text-[#6E5637]">
                          +{project.techStack.length - 5} more
                        </li>
                      ) : null}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-7 sm:px-8 py-5 border-t border-[#D9D7D2]/60 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group/link inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#161513] hover:text-[#6E5637] transition-colors"
                  >
                    <span>View Project</span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#D9D7D2] group-hover/link:border-[#161513] group-hover/link:bg-[#161513] group-hover/link:text-[#FFFFFF] transition-colors">
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>

                  {project.demoVideo ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideoProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>Watch Demo</span>
                    </button>
                  ) : project.demoLink ? (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors"
                    >
                      <span>View Demo</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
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
