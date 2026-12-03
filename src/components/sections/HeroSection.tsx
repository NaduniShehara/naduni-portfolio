"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { CvActions } from "@/components/ui/CvActions";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function HeroSection({ cv }: { cv: CvAvailability }) {
  return (
    <section
      id="home"
      className="relative bg-[#161513] text-[#FFFFFF] overflow-hidden"
    >
      {/* Subtle architectural dark espresso glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_32%,rgba(41,36,31,0.92),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-35"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="inline-flex items-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.26em] text-[#C6A477] font-semibold">
              <span aria-hidden="true" className="h-px w-5 sm:w-8 shrink-0 bg-[#C6A477]" />
              <span>{profileData.heroLabel}</span>
            </div>

            <h1 className="mt-5 font-display font-bold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.45rem,7.2vw,6.25rem)] text-[#FFFFFF] break-words">
              BUILDING SOFTWARE
              <span className="block text-[#C6A477]">WITH PURPOSE.</span>
            </h1>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-serif text-2xl sm:text-3xl font-medium text-[#FFFFFF]">
                {profileData.displayName}
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-[#A88B65]"
              >
                —
              </span>
              <p className="text-sm sm:text-base font-medium uppercase tracking-[0.18em] text-[#D9D7D2]">
                {profileData.title}
              </p>
            </div>

            <p className="mt-5 max-w-xl text-[15.5px] sm:text-base leading-[1.75] text-[#D9D7D2]">
              {profileData.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#work"
                className="inline-flex items-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold bg-[#C6A477] text-[#161513] hover:bg-[#FFFFFF] transition-colors duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold border border-[#A88B65]/55 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] transition-colors duration-200"
              >
                <span>Let&apos;s Connect</span>
              </Link>

              <CvActions cv={cv} variant="hero" />
            </div>

            <div className="mt-8 pt-6 border-t border-[#49443D]/70 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <span className="text-xs text-[#D9D7D2]/90 break-all min-w-0">
                {profileData.location} · {profileData.social.email}
              </span>
            </div>
          </motion.div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px]">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#A88B65]/40 pointer-events-none"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#29241F] border border-[#A88B65]/35">
                <Image
                  src={profileData.portraitPath}
                  alt={profileData.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 400px, 430px"
                  className="object-cover object-[50%_16%] brightness-[0.94] contrast-[1.04]"
                />
                {/* Editorial dark vignette blending the outer studio grey edges into #161513/#29241F while keeping face, white shirt, and black blazer crisp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_64%_68%_at_50%_46%,transparent_34%,rgba(22,21,19,0.58)_74%,rgba(22,21,19,0.96)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161513] via-[#161513]/45 to-transparent"
                />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#C6A477] font-semibold">
                  <span>{profileData.university}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
