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
      {/* Subtle architectural dark espresso ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,rgba(41,36,31,0.95),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-25"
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
              <span
                aria-hidden="true"
                className="h-px w-5 sm:w-8 shrink-0 bg-[#C6A477]"
              />
              <span>{profileData.heroLabel}</span>
            </div>

            <h1 className="mt-5 font-display font-bold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.45rem,7.2vw,6.25rem)] text-[#FFFFFF] break-words">
              BUILDING SOFTWARE
              <span className="block text-[#C6A477]">WITH PURPOSE.</span>
            </h1>

            {/* Prominent Owner Name + Primary Title */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                {profileData.displayName}
              </p>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#29241F] border border-[#A88B65]/40 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#C6A477]">
                {profileData.title}
              </span>
            </div>

            <p className="mt-5 max-w-xl text-[15.5px] sm:text-base leading-[1.75] text-[#D9D7D2]">
              {profileData.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold bg-[#C6A477] text-[#161513] hover:bg-[#FFFFFF] transition-colors duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold border border-[#A88B65]/55 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] transition-colors duration-200"
              >
                <span>Let&apos;s Connect</span>
              </Link>

              <CvActions cv={cv} variant="hero" />
            </div>

            <div className="mt-9 pt-6 border-t border-[#49443D]/60 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <span className="text-xs text-[#D9D7D2]/90 break-all min-w-0">
                {profileData.location} · {profileData.social.email}
              </span>
            </div>
          </motion.div>

          {/* Right Portrait — Refined Soft-Edged Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[395px] lg:max-w-[420px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#29241F] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-[#A88B65]/25">
                <Image
                  src={profileData.portraitPath}
                  alt={profileData.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 395px, 420px"
                  className="object-cover object-[50%_16%] brightness-[0.96] contrast-[1.03]"
                />
                {/* Soft natural bottom & perimeter integration without harsh dark spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(22,21,19,0.08)_0%,transparent_28%,transparent_68%,rgba(22,21,19,0.72)_92%,rgba(22,21,19,0.92)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(22,21,19,0.32)] rounded-2xl"
                />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#C6A477] font-semibold">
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
