"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { researchData } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchSection() {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="relative bg-[#29241F] text-[#FFFFFF] py-20 sm:py-28 border-b border-[#A88B65]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(198,164,119,0.09),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Open Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Ongoing Research"
              title={researchData.sectionTitle}
              theme="dark"
            />

            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161513]/65 text-xs font-semibold text-[#C6A477]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{researchData.status}</span>
            </div>

            <h3 className="mt-5 font-display font-bold text-[1.35rem] sm:text-[1.55rem] tracking-[-0.02em] leading-[1.3] text-[#FFFFFF]">
              {researchData.title}
            </h3>

            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#D9D7D2]">
              {researchData.paragraphs[0]}
            </p>

            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.p
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, height: 0, marginTop: 0 }
                  }
                  animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0, marginTop: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#D9D7D2]"
                >
                  {researchData.paragraphs[1]}
                </motion.p>
              ) : null}
            </AnimatePresence>

            {researchData.paragraphs.length > 1 ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#C6A477] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>
                  {expanded
                    ? "Hide Evaluation Scope"
                    : "Read Experimental Evaluation Scope"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    expanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            ) : null}

            <div className="mt-8 pt-6 border-t border-[#A88B65]/20">
              <p className="text-[13px] font-semibold text-[#C6A477] mb-3.5">
                Research Technologies
              </p>
              <ul className="flex flex-wrap gap-2">
                {researchData.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-[#161513]/70 text-[#FFFFFF]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Proposed Conceptual Architecture — Open Architectural Column */}
          <Reveal
            delay={0.08}
            className="lg:col-span-5 pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#A88B65]/25 lg:pl-12"
          >
            <div className="pb-4 border-b border-[#A88B65]/20 flex items-center justify-between gap-2">
              <p className="font-display text-[15px] font-semibold text-[#FFFFFF]">
                Proposed Conceptual Framework
              </p>
              <span className="text-[13px] font-medium text-[#C6A477]">
                Ongoing Study
              </span>
            </div>

            <ol className="relative mt-7 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#C6A477]/75 before:via-[#A88B65]/40 before:to-transparent">
              {researchData.conceptualLayers.map((layer) => (
                <li
                  key={layer.step}
                  className="relative flex items-start gap-4 group"
                >
                  <span className="relative z-10 w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-[#161513] border border-[#C6A477]/50 group-hover:border-[#C6A477] font-display font-bold text-xs text-[#C6A477] tabular-nums transition-colors">
                    {layer.step}
                  </span>
                  <div className="pt-0.5">
                    <h4 className="font-display text-[15.5px] font-semibold text-[#FFFFFF]">
                      {layer.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#D9D7D2]">
                      {layer.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-7 pt-5 border-t border-[#A88B65]/20 text-[13px] leading-relaxed text-[#D9D7D2]/85">
              Evaluated with synthetic organizational data in controlled
              experimental scenarios. No completed validation or published
              results claimed.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
