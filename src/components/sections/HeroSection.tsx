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
      {/* Subtle architectural warm backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,rgba(41,36,31,0.9),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-rule opacity-20"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            {/* Prominent Personal Identity Lockup */}
            <div>
              <p className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.35rem,3.8vw,3.15rem)] text-[#FFFFFF]">
                {profileData.displayName}
              </p>
              <p className="mt-1.5 font-display font-semibold tracking-[-0.015em] text-[clamp(1.2rem,1.65vw,1.45rem)] text-[#C6A477]">
                {profileData.title}
              </p>
            </div>

            <h1 className="mt-5 font-display font-[750] tracking-[-0.035em] leading-[1.03] text-[clamp(2.65rem,5.4vw,4.75rem)] text-[#FFFFFF] text-balance break-words">
              Building software
              <span className="block text-[#C6A477]">with purpose.</span>
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.7] text-[#D9D7D2]">
              {profileData.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold bg-[#C6A477] text-[#161513] hover:bg-[#FFFFFF] transition-colors duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-medium border border-[#A88B65]/55 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] transition-colors duration-200"
              >
                <span>Let&apos;s Connect</span>
              </Link>

              <CvActions cv={cv} variant="hero" />
            </div>

            <div className="mt-8 pt-6 border-t border-[#49443D]/60 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#A88B65]/40 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <span className="text-sm text-[#E5E3DE] break-all min-w-0">
                {profileData.location} · {profileData.social.email}
              </span>
            </div>
          </motion.div>

          {/* Right Portrait — Original High-Quality Photo with Refined Editorial Crop & Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[370px] lg:max-w-[405px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#29241F] border border-[#A88B65]/30 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.72)]">
                <Image
                  src={profileData.portraitPath}
                  alt={profileData.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 370px, 405px"
                  className="object-cover object-[50%_26%] scale-[1.16] origin-[50%_62%]"
                />
                {/* Subtle bottom gradient solely for clean university caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161513]/75 via-[#161513]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#FFFFFF]">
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
