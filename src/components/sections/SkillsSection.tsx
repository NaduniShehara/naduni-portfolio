import { Cpu, Database, Layers, Server } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechLogos";

const cardIcons: Record<string, typeof Server> = {
  backend: Server,
  fullstack: Layers,
  "databases-tools": Database,
  emerging: Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="expertise"
      className="bg-[#161513] text-[#FFFFFF] py-20 sm:py-28 border-b border-[#A88B65]/20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            title="Technical expertise."
            subtitle="Core software engineering strengths centered on backend systems and full-stack delivery, paired with ongoing learning in modern AI and web frameworks."
            theme="dark"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = cardIcons[group.id] ?? Server;
            const orderNum = `0${idx + 1}`;

            return (
              <Reveal key={group.id} delay={idx * 0.05} className="h-full">
                <div className="h-full rounded-xl bg-[#29241F]/55 border border-[#49443D]/70 hover:border-[#C6A477]/70 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#49443D]/55">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#161513]/85 border border-[#A88B65]/30 text-[#C6A477]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-display font-semibold text-[15px] text-[#C6A477] tabular-nums">
                        {orderNum}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-bold text-[1.1875rem] sm:text-[1.25rem] tracking-[-0.02em] leading-snug text-[#FFFFFF]">
                      {group.category}
                    </h3>

                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#D9D7D2]">
                      {group.subtitle}
                    </p>

                    <ul className="mt-6 divide-y divide-[#49443D]/45">
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0 text-[14.5px] text-[#F4F3F0]"
                        >
                          <span className="w-5 h-5 shrink-0 flex items-center justify-center text-[#C6A477]">
                            <TechLogo name={skill.name} className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1 flex flex-wrap items-baseline justify-between gap-x-2">
                            <span className="font-medium text-[#FFFFFF]">
                              {skill.name}
                            </span>
                            {skill.descriptor ? (
                              <span className="text-xs font-semibold text-[#C6A477]">
                                {skill.descriptor}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
