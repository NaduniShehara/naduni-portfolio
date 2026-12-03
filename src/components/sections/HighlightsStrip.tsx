import { projectsData } from "@/data/projects";
import { certificationsData } from "@/data/certifications";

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
      label: "Course Credentials",
      detail: "LLMs, Agents, AI/ML & Data Foundations",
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
      className="bg-[#29241F] text-[#FFFFFF] border-y border-[#A88B65]/25"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#A88B65]/25">
          {items.map((item) => (
            <div
              key={item.label}
              className="py-6 sm:py-7 md:px-7 first:md:pl-0 last:md:pr-0 flex items-center gap-4 sm:gap-5"
            >
              <span className="font-display font-bold text-3xl sm:text-[2.5rem] leading-none tracking-[-0.01em] text-[#C6A477] tabular-nums shrink-0">
                {item.value}
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] uppercase tracking-[0.14em] font-semibold text-[#FFFFFF]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#D9D7D2]/85">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
