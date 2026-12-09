import { Code2, Cpu, Database, Layers, ShieldCheck, Users } from "lucide-react";
import {
  emergingTechnologies,
  professionalSkills,
  skillGroups,
} from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechLogos";

const categoryIcons: Record<string, typeof Code2> = {
  "languages-web": Code2,
  "frameworks-libraries": Layers,
  "databases-tools": Database,
  "engineering-practices": ShieldCheck,
};

export function SkillsSection() {
  const visibleGroups = skillGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((skill) => skill.enabled !== false),
    }))
    .filter((group) => group.items.length > 0);

  const visibleEmerging = emergingTechnologies.items.filter(
    (skill) => skill.enabled !== false
  );

  const visibleProfessional = professionalSkills.filter(
    (skill) => skill.enabled !== false
  );

  return (
    <section
      id="expertise"
      className="relative bg-[#161513] text-[#FFFFFF] py-16 sm:py-24 border-b border-[#A88B65]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(198,164,119,0.08),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            title="Technical expertise."
            subtitle="Core software engineering capabilities across languages, frameworks, tooling, and system design, complemented by emerging AI and professional skills."
            theme="dark"
          />
        </Reveal>

        {/* Four Main Categories: Balanced 2x2 Grid on Desktop, Single Column on Mobile */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-8 sm:gap-y-10 items-start">
          {visibleGroups.map((group, idx) => {
            const Icon = categoryIcons[group.id] ?? Code2;
            const orderNum = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={group.id} delay={idx * 0.04}>
                <div className="border-t border-[#A88B65]/35 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-display font-semibold text-xs text-[#C6A477] tabular-nums shrink-0">
                        {orderNum}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-px bg-[#A88B65]/35 shrink-0"
                      />
                      <h3 className="font-display font-bold text-[1.0625rem] sm:text-[1.15rem] tracking-[-0.018em] leading-snug text-[#FFFFFF]">
                        {group.category}
                      </h3>
                    </div>
                    <Icon
                      className="w-4 h-4 shrink-0 text-[#C6A477]/85"
                      aria-hidden="true"
                    />
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1.5 rounded-md bg-[#29241F]/65 border border-[#A88B65]/20 text-[13px] leading-snug text-[#F4F3F0] transition-colors duration-200 hover:bg-[#29241F] hover:border-[#C6A477]/45"
                      >
                        <TechLogo
                          name={skill.name}
                          className="w-3.5 h-3.5 shrink-0 text-[#C6A477]"
                        />
                        <span className="font-medium text-[#F4F3F0]">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Emerging Technologies: Compact Full-Width Subsection */}
        {visibleEmerging.length > 0 ? (
          <Reveal delay={0.16}>
            <div className="mt-9 sm:mt-10 pt-6 border-t border-[#A88B65]/35">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Cpu
                    className="w-4 h-4 shrink-0 text-[#C6A477]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-[1.0625rem] sm:text-[1.15rem] tracking-[-0.018em] leading-snug text-[#FFFFFF]">
                    {emergingTechnologies.category}
                  </h3>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {visibleEmerging.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1.5 rounded-md bg-[#29241F]/65 border border-[#A88B65]/20 text-[13px] leading-snug text-[#F4F3F0] transition-colors duration-200 hover:bg-[#29241F] hover:border-[#C6A477]/45"
                  >
                    <TechLogo
                      name={skill.name}
                      className="w-3.5 h-3.5 shrink-0 text-[#C6A477]"
                    />
                    <span className="font-medium text-[#F4F3F0]">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}

        {/* Professional Skills: Compact Full-Width Subsection */}
        {visibleProfessional.length > 0 ? (
          <Reveal delay={0.2}>
            <div className="mt-7 sm:mt-8 pt-6 border-t border-[#A88B65]/20">
              <div className="flex items-center gap-2.5 min-w-0">
                <Users
                  className="w-4 h-4 shrink-0 text-[#C6A477]"
                  aria-hidden="true"
                />
                <h3 className="font-display font-bold text-[1.0625rem] sm:text-[1.15rem] tracking-[-0.018em] leading-snug text-[#FFFFFF]">
                  Professional Skills
                </h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {visibleProfessional.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1.5 rounded-md bg-[#29241F]/50 border border-[#A88B65]/18 text-[13px] leading-snug text-[#D9D7D2] transition-colors duration-200 hover:bg-[#29241F]/80 hover:border-[#C6A477]/40 hover:text-[#F4F3F0]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#C6A477]/80 shrink-0"
                    />
                    <span className="font-medium">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
