import { Download, Eye } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";

interface CvActionsProps {
  cv: CvAvailability;
  variant?: "hero" | "navbar" | "about";
}

export function CvActions({ cv, variant = "hero" }: CvActionsProps) {
  if (!cv.isAvailable) {
    return null;
  }

  if (variant === "navbar") {
    return (
      <a
        href={cv.filePath}
        download={cv.fileName}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold text-[#161513] bg-[#C6A477] hover:bg-[#FFFFFF] transition-colors duration-200"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{cv.label}</span>
      </a>
    );
  }

  if (variant === "about") {
    return (
      <div className="inline-flex flex-wrap items-center gap-3">
        <a
          href={cv.filePath}
          download={cv.fileName}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors"
        >
          <Download className="w-4 h-4 text-[#C6A477]" aria-hidden="true" />
          <span>{cv.label}</span>
        </a>
        <a
          href={cv.filePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold border border-[#161513]/25 text-[#161513] hover:border-[#161513] transition-colors"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>{cv.viewLabel}</span>
        </a>
      </div>
    );
  }

  return (
    <a
      href={cv.filePath}
      download={cv.fileName}
      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#FFFFFF] border border-[#C6A477]/65 hover:border-[#C6A477] hover:bg-[#29241F] transition-colors duration-200"
    >
      <Download className="w-4 h-4 text-[#C6A477]" aria-hidden="true" />
      <span>{cv.label}</span>
    </a>
  );
}
