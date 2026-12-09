import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#161513] text-[#FFFFFF] flex items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C6A477]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display font-semibold tracking-[-0.025em] text-3xl sm:text-4xl text-[#FFFFFF]">
          This page could not be located.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#D9D7D2]">
          The requested route may have moved or does not exist. Return to the
          portfolio overview to explore projects, credentials, and research.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#C6A477] text-[#161513] hover:bg-[#FFFFFF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
