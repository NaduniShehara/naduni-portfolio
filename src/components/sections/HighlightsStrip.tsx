import { projectsData } from "@/data/projects";
import { certificationsData } from "@/data/certifications";
import { Reveal } from "@/components/ui/Reveal";

export function HighlightsStrip() {
  const projectCount = String(projectsData.length).padStart(2, "0");
  const credentialCount = String(certificationsData.length).padStart(2, "0");

  const items = [
    {
      value: projectCount,
      label: "Completed Projects",
      detail: "Independent & Collaborative Systems",
    },
    {
      value: credentialCount,
      label: "Certifications",
      detail: "AI/ML, Agents, LLMs, Data & IoT",
    },
    {
      value: "IEEE WIE",
      label: "Webmaster",
      detail: "Uva Wellassa University Student Branch",
    },
  ];

  return (
    <section
      aria-label="Professional Highlights"
      className="relative bg-gradient-to-r from-[#211D19] via-[#29241F] to-[#211D19] text-[#FFFFFF] border-y border-[#A88B65]/25"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#A88B65]/20">
          {items.map((item, idx) => (
            <Reveal
              key={item.label}
              delay={idx * 0.05}
              y={10}
              className="py-7 sm:py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex items-center gap-4 sm:gap-5 group"
            >
              <span className="font-display font-bold text-2xl sm:text-[1.95rem] leading-none tracking-[-0.025em] gold-shimmer-text tabular-nums shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
                {item.value}
              </span>
              <div className="min-w-0">
                <p className="font-display text-[15px] font-semibold text-[#FFFFFF]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-[#E5E3DE]/90">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
