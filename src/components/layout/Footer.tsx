"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Research", href: "/#research" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#1A1815] to-[#161513] text-[#F4F3F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A477]/45 to-transparent"
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-[#49443D]/55">
          <div className="flex items-center gap-4">
            <Link
              href="/#home"
              className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.03em] text-[#FFFFFF] hover:text-[#C6A477] transition-colors"
            >
              {profileData.monogram}
            </Link>
            <div className="h-8 w-px bg-[#A88B65]/35" aria-hidden="true" />
            <div>
              <p className="font-display text-[15px] font-semibold text-[#FFFFFF]">
                {profileData.displayName}
              </p>
              <p className="text-[13px] font-medium text-[#C6A477]">
                {profileData.title}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#E8E6E1]/90 hover:text-[#C6A477] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profileData.social.email}`}
              aria-label="Send email to Naduni Jayathilake"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#E8E6E1] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#E8E6E1] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={profileData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#E8E6E1] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="group ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13.5px] font-medium border border-[#A88B65]/40 text-[#C6A477] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#FFFFFF] transition-all duration-200 cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#D9D7D2]/85">
          <p>
            © {year} {profileData.displayName}. All rights reserved.
          </p>
          <p>{profileData.location}</p>
        </div>
      </div>
    </footer>
  );
}
