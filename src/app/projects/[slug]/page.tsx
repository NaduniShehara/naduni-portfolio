import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  User,
  Users,
} from "lucide-react";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { getCvAvailability } from "@/lib/cv";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import {
  ProjectDemoButton,
  ProjectDemoMedia,
  ProjectGallery,
} from "@/components/projects/ProjectDetailClient";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Naduni Jayathilake`,
      description: project.shortDescription,
      images: [
        {
          url: project.posterImage,
          alt: project.posterAlt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const cv = getCvAvailability();
  const relatedProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <Navbar cv={cv} />
      <main id="main-content" className="flex-1 bg-[#F4F3F0] text-[#242424]">
        {/* Dark Case Study Hero */}
        <section className="relative bg-[#161513] text-[#FFFFFF] pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#A88B65]/25 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_25%,rgba(198,164,119,0.12),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          />
          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C6A477] hover:text-[#FFFFFF] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium bg-[#29241F] text-[#C6A477]">
                {project.isGroupProject ? (
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <User className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{project.type}</span>
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#29241F]/60 text-[#F4F3F0]">
                {project.isGroupProject
                  ? "Collaborative Group Project"
                  : "Independent Project"}
              </span>
            </div>

            <h1 className="mt-5 font-display font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4.2vw,3.35rem)] text-[#FFFFFF]">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-[15.5px] sm:text-lg leading-[1.75] text-[#D9D7D2]">
              {project.shortDescription}
            </p>

            {/* Primary Case Study Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {project.demoVideo ? (
                <ProjectDemoButton
                  title={project.title}
                  demoVideo={project.demoVideo}
                  posterImage={project.posterImage}
                />
              ) : null}

              {project.demoLink ? (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#C6A477] text-[#161513] shadow-[0_12px_28px_-12px_rgba(198,164,119,0.5)] hover:bg-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>View Project Demo</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}

              {project.repositories?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[#A88B65]/45 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>{repo.label}</span>
                </a>
              ))}
            </div>

            {/* Large Hero Image / Video Poster */}
            <div className="mt-10">
              <ProjectDemoMedia
                title={project.title}
                posterImage={project.posterImage}
                posterAlt={project.posterAlt}
                demoVideo={project.demoVideo}
              />
            </div>
          </div>
        </section>

        {/* Engineering Case Study Breakdown */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 space-y-14">
            {/* Overview & Technology Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D9D7D2]">
              <div className="lg:col-span-7 py-1">
                <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[#6E5637] font-semibold">
                  <span aria-hidden="true" className="h-px w-5 bg-[#6E5637]" />
                  <span>Project Overview</span>
                </div>
                <h2 className="mt-2.5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#161513]">
                  Architecture & Purpose
                </h2>
                <p className="mt-4 text-[15.5px] sm:text-base leading-[1.82] text-[#49443D]">
                  {project.overview}
                </p>
              </div>

              <div className="lg:col-span-5 pt-6 lg:pt-1 border-t lg:border-t-0 lg:border-l border-[#D9D7D2] lg:pl-10">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E5637] font-semibold">
                  Technology Stack
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#FFFFFF] text-[#242424] shadow-[0_2px_8px_-4px_rgba(22,21,19,0.1)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              <div className="pt-6 border-t border-[#A88B65]/45">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E5637] font-semibold">
                  01 · Problem
                </p>
                <h2 className="mt-2 font-display font-semibold text-2xl tracking-[-0.02em] text-[#161513]">
                  The Challenge
                </h2>
                <p className="mt-4 text-[15px] sm:text-base leading-[1.8] text-[#49443D]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="pt-6 border-t border-[#C6A477]">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E5637] font-semibold">
                  02 · Solution
                </p>
                <h2 className="mt-2 font-display font-semibold text-2xl tracking-[-0.02em] text-[#161513]">
                  Engineering Approach
                </h2>
                <p className="mt-4 text-[15px] sm:text-base leading-[1.8] text-[#49443D]">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            {/* Key Features & Technical Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-[#D9D7D2]">
              <div
                className={
                  project.technicalHighlights?.length
                    ? "lg:col-span-7"
                    : "lg:col-span-12"
                }
              >
                <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-[#6E5637] font-semibold">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Key Features</span>
                </div>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#242424]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C6A477] shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.technicalHighlights?.length ? (
                <div className="lg:col-span-5 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D9D7D2] lg:pl-10">
                  <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-[#6E5637] font-semibold">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>Technical Highlights</span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {project.technicalHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#242424] pb-3 border-b border-[#D9D7D2]/60 last:border-b-0 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A88B65] shrink-0"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Screenshot / Hardware Gallery */}
            {project.gallery?.length ? (
              <div className="pt-8 border-t border-[#D9D7D2]">
                <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[#6E5637] font-semibold">
                  <span aria-hidden="true" className="h-px w-5 bg-[#6E5637]" />
                  <span>Visual Gallery</span>
                </div>
                <h2 className="mt-2.5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#161513]">
                  Application & System Views
                </h2>
                <div className="mt-6">
                  <ProjectGallery items={project.gallery} />
                </div>
              </div>
            ) : null}

            {/* Lessons Learned — Open Editorial Block */}
            {project.challengesAndLessons.length ? (
              <div className="pt-8 border-t border-[#D9D7D2]">
                <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[#6E5637] font-semibold">
                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                  <span>Engineering Reflections</span>
                </div>
                <h2 className="mt-2.5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#161513]">
                  Lessons Learned
                </h2>
                <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  {project.challengesAndLessons.map((lesson, idx) => (
                    <li
                      key={idx}
                      className="pt-5 border-t border-[#A88B65]/45 flex flex-col gap-2 text-[15px] leading-relaxed text-[#49443D]"
                    >
                      <span className="font-display font-bold text-xl text-[#6E5637] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Related Projects */}
            <div className="pt-8 border-t border-[#D9D7D2]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[#6E5637] font-semibold">
                    <span aria-hidden="true" className="h-px w-5 bg-[#6E5637]" />
                    <span>Continue Exploring</span>
                  </div>
                  <h2 className="mt-1.5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.02em] text-[#161513]">
                    Related Projects
                  </h2>
                </div>
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[#161513]/20 text-[#161513] hover:border-[#161513] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Portfolio</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="group flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                  >
                    <div className="relative w-full sm:w-52 aspect-[16/10] shrink-0 rounded-2xl overflow-hidden bg-[#161513] shadow-[0_12px_28px_-14px_rgba(22,21,19,0.2)] group-hover:-translate-y-1 transition-transform duration-300">
                      <Image
                        src={rel.posterImage}
                        alt={rel.posterAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 208px"
                        className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6E5637]">
                          {rel.type}
                        </p>
                        <h3 className="mt-1 font-display font-semibold text-xl tracking-[-0.015em] text-[#161513] group-hover:text-[#6E5637] transition-colors">
                          {rel.name}
                        </h3>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#161513]">
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
