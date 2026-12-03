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
      className="bg-[#161513] text-[#FFFFFF] py-20 sm:py-24 border-b border-[#A88B65]/25"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Capabilities"
            title="WHAT I BRING."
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
                <div className="h-full bg-[#29241F]/65 border border-[#49443D]/80 hover:border-[#C6A477] transition-colors duration-300 p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#49443D]/70">
                      <span className="font-display font-bold text-5xl leading-none text-[#C6A477] tabular-nums">
                        {orderNum}
                      </span>
                      <span className="w-10 h-10 flex items-center justify-center bg-[#161513] border border-[#A88B65]/35 text-[#C6A477]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-bold uppercase text-2xl tracking-[-0.01em] text-[#FFFFFF]">
                      {group.category}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#D9D7D2]/90">
                      {group.subtitle}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center gap-3 px-3 py-2.5 bg-[#161513]/80 border border-[#49443D]/60 text-sm text-[#F4F3F0]"
                        >
                          <span className="w-6 h-6 shrink-0 flex items-center justify-center text-[#C6A477]">
                            <TechLogo name={skill.name} className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="font-medium text-[#FFFFFF]">
                              {skill.name}
                            </span>
                            {skill.descriptor ? (
                              <span className="block text-[11px] text-[#C6A477]">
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
