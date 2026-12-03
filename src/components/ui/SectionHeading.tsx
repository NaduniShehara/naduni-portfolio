interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"
      }
    >
      <div
        className={`inline-flex items-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.26em] font-semibold ${
          isDark ? "text-[#C6A477]" : "text-[#6E5637]"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-5 sm:w-8 shrink-0 ${isDark ? "bg-[#C6A477]" : "bg-[#6E5637]"}`}
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-4 font-display font-bold uppercase tracking-[-0.015em] leading-[0.98] text-[clamp(2.15rem,4.4vw,4rem)] break-words ${
          isDark ? "text-[#FFFFFF]" : "text-[#161513]"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-[15.5px] sm:text-base leading-[1.7] ${
            isDark ? "text-[#D9D7D2]" : "text-[#49443D]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
