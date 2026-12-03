"use client";

import { useState } from "react";
import { ArrowDown, ChevronDown, ShieldCheck } from "lucide-react";
import { researchData } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="research"
      className="bg-[#29241F] text-[#FFFFFF] py-20 sm:py-24 border-b border-[#A88B65]/25"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Academic Exploration"
              title={researchData.sectionTitle}
              theme="dark"
            />

            <div className="mt-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#C6A477]/45 bg-[#161513]/70 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C6A477]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{researchData.status}</span>
            </div>

            <h3 className="mt-5 font-serif text-2xl sm:text-[1.85rem] font-medium leading-[1.28] text-[#FFFFFF]">
              {researchData.title}
            </h3>

            <p className="mt-4 text-[15.5px] sm:text-base leading-[1.75] text-[#D9D7D2]">
              {researchData.paragraphs[0]}
            </p>

            {expanded ? (
              <p className="mt-4 text-[15.5px] sm:text-base leading-[1.75] text-[#D9D7D2]">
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

            <div className="mt-7 pt-6 border-t border-[#A88B65]/25">
              <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C6A477] mb-3">
                Research Technologies
              </p>
              <ul className="flex flex-wrap gap-2">
                {researchData.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3.5 py-1.5 text-xs font-medium bg-[#161513] text-[#F4F3F0] border border-[#A88B65]/35"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Conceptual Architecture Diagram */}
          <Reveal
            delay={0.08}
            className="lg:col-span-5 bg-[#161513] border border-[#A88B65]/35 p-6 sm:p-8"
          >
            <div className="pb-4 border-b border-[#49443D]/70 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C6A477]">
                Conceptual Architecture
              </p>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#D9D7D2]">
                Ongoing Study
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {researchData.conceptualLayers.map((layer, index) => (
                <div key={layer.step}>
                  <div className="p-4 bg-[#29241F]/70 border border-[#A88B65]/30">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#FFFFFF]">
                        {layer.title}
                      </span>
                      <span className="font-display font-bold text-lg text-[#C6A477] tabular-nums">
                        {layer.step}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#D9D7D2]/90">
                      {layer.detail}
                    </p>
                  </div>
                  {index < researchData.conceptualLayers.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="flex justify-center py-1 text-[#C6A477]"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <p className="mt-5 pt-4 border-t border-[#49443D]/70 text-[11px] leading-relaxed text-[#D9D7D2]/80">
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
