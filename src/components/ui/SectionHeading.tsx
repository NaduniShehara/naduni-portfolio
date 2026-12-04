interface SectionHeadingProps {
  eyebrow?: string;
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
      {eyebrow ? (
        <div
          className={`mb-3.5 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] font-semibold ${
            isDark ? "text-[#C6A477]" : "text-[#6E5637]"
          } ${align === "center" ? "justify-center" : ""}`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-5 shrink-0 ${
              isDark ? "bg-[#C6A477]" : "bg-[#6E5637]"
            }`}
          />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2
        className={`font-display font-bold tracking-[-0.028em] leading-[1.1] text-[clamp(2.05rem,3.4vw,2.95rem)] break-words ${
          isDark ? "text-[#FFFFFF]" : "text-[#161513]"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] ${
            isDark ? "text-[#D9D7D2]" : "text-[#49443D]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
