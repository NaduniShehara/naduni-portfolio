"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { researchData } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="research"
      className="bg-[#29241F] text-[#FFFFFF] py-20 sm:py-28 border-b border-[#A88B65]/20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Open Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Academic Exploration"
              title={researchData.sectionTitle}
              theme="dark"
            />

            <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C6A477]/40 bg-[#161513]/60 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C6A477]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{researchData.status}</span>
            </div>

            <h3 className="mt-6 font-serif text-2xl sm:text-[1.9rem] font-medium leading-[1.3] text-[#FFFFFF]">
              {researchData.title}
            </h3>

            <p className="mt-4 text-[15.5px] sm:text-base leading-[1.8] text-[#D9D7D2]">
              {researchData.paragraphs[0]}
            </p>

            {expanded ? (
              <p className="mt-4 text-[15.5px] sm:text-base leading-[1.8] text-[#D9D7D2]">
                {researchData.paragraphs[1]}
              </p>
            ) : null}

            {researchData.paragraphs.length > 1 ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A477] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>
                  {expanded
                    ? "Hide Evaluation Scope"
                    : "Read Experimental Evaluation Scope"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            ) : null}

            <div className="mt-8 pt-6 border-t border-[#A88B65]/20">
              <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C6A477] mb-3.5">
                Research Technologies
              </p>
              <ul className="flex flex-wrap gap-2">
                {researchData.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#161513]/85 text-[#F4F3F0] border border-[#A88B65]/30"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Proposed Conceptual Architecture Panel (Minimal Connected Nodes) */}
          <Reveal
            delay={0.08}
            className="lg:col-span-5 rounded-2xl bg-[#161513]/90 border border-[#A88B65]/25 p-7 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
          >
            <div className="pb-4 border-b border-[#49443D]/60 flex items-center justify-between gap-2">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C6A477]">
                Proposed Conceptual Framework
              </p>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#D9D7D2]/80">
                Ongoing Study
              </span>
            </div>

            <ol className="relative mt-6 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-[#A88B65]/35">
              {researchData.conceptualLayers.map((layer) => (
                <li key={layer.step} className="relative flex items-start gap-4">
                  <span className="relative z-10 w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-[#29241F] border border-[#C6A477]/55 font-display font-bold text-sm text-[#C6A477] tabular-nums">
                    {layer.step}
                  </span>
                  <div className="pt-0.5">
                    <h4 className="text-sm font-semibold text-[#FFFFFF]">
                      {layer.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#D9D7D2]/85">
                      {layer.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-7 pt-4 border-t border-[#49443D]/60 text-[11px] leading-relaxed text-[#D9D7D2]/75">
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
