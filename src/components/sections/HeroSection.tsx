"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { CvActions } from "@/components/ui/CvActions";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import heroFinalImg from "../../../public/images/profile/hero-final.png";

export function HeroSection({ cv }: { cv: CvAvailability }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative bg-[#161513] text-[#FFFFFF] overflow-hidden"
    >
      {/* Responsive SVG clipPath for a soft, smooth curved left boundary on desktop */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="hero-portrait-curve" clipPathUnits="objectBoundingBox">
            <path d="M 0.16 0 C 0.03 0.26, 0.00 0.58, 0.00 1 L 1 1 L 1 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle warm editorial backdrop on the dark text side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_35%,rgba(41,36,31,0.95),transparent_64%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-[54%_46%] lg:min-h-[min(calc(100svh-72px),740px)] items-stretch">
        {/* Left Content (~55% Split) */}
        <div className="relative min-w-0 flex items-center pl-5 pr-5 sm:pl-8 sm:pr-8 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))] lg:pr-8 xl:pr-12 py-12 sm:py-16 lg:py-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[620px] min-w-0"
          >
            {/* Prominent Personal Identity Lockup */}
            <div className="inline-flex flex-col border-l-2 border-[#C6A477] pl-4">
              <p className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.15rem,3.5vw,3rem)] text-[#FFFFFF]">
                {profileData.displayName}
              </p>
              <p className="mt-1 font-display font-semibold tracking-[-0.01em] text-[clamp(1.1rem,1.45vw,1.35rem)] text-[#C6A477]">
                {profileData.title}
              </p>
            </div>

            <h1 className="mt-6 font-display font-[750] tracking-[-0.035em] leading-[1.03] text-[clamp(2.4rem,4.3vw,4.35rem)] text-[#FFFFFF]">
              <span className="block lg:whitespace-nowrap">
                Building software
              </span>
              <span className="block gold-shimmer-text pb-1 lg:whitespace-nowrap">
                with purpose.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.72] text-[#D9D7D2]">
              {profileData.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#C6A477] text-[#161513] shadow-[0_12px_32px_-12px_rgba(198,164,119,0.55)] hover:bg-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-medium border border-[#A88B65]/50 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F]/60 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Let&apos;s Connect</span>
              </Link>

              <CvActions cv={cv} variant="hero" />
            </div>

            <div className="mt-9 pt-6 border-t border-[#49443D]/50 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#F4F3F0] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#F4F3F0] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#F4F3F0] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <span className="text-sm text-[#E5E3DE]/90 break-words min-w-0">
                {profileData.location} · {profileData.social.email}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait (~45% Split) — Exact Provided Image with Soft Curved Left Boundary */}
        <div className="relative z-10 min-w-0 w-full h-[460px] sm:h-[600px] lg:h-full lg:min-h-[min(calc(100svh-72px),740px)] overflow-hidden lg:[clip-path:url(#hero-portrait-curve)]">
          <Image
            src={heroFinalImg}
            alt={profileData.portraitAlt}
            fill
            preload
            sizes="(max-width: 1023px) 100vw, 46vw"
            className="object-cover object-[50%_26%] scale-[1.12] origin-[50%_82%] lg:object-[50%_24%] lg:scale-[1.06] lg:origin-[50%_88%] xl:scale-[1.22] xl:origin-[50%_88%] select-none"
          />
        </div>
      </div>
    </section>
  );
}
