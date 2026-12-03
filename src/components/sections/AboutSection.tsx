import Image from "next/image";
import { GraduationCap, Calendar, MapPin, Mail } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { educationData } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CvActions } from "@/components/ui/CvActions";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function AboutSection({ cv }: { cv: CvAvailability }) {
  const edu = educationData[0];

  return (
    <section
      id="about"
      className="bg-[#FFFFFF] text-[#242424] py-20 sm:py-28 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Editorial Photograph */}
          <Reveal className="lg:col-span-5">
            <div className="max-w-[420px] mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F4F3F0] shadow-[0_22px_50px_-18px_rgba(22,21,19,0.16)]">
                <Image
                  src={profileData.portraitPath}
                  alt={profileData.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Open Editorial Narrative + Compact Academic Strip */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SectionHeading
              eyebrow="The Person Behind the Code"
              title={profileData.aboutTitle}
              theme="light"
            />

            <div className="mt-7 space-y-5 text-[15.5px] sm:text-base leading-[1.82] text-[#49443D]">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {edu ? (
              <div className="mt-9 rounded-xl bg-[#F4F3F0]/80 px-6 py-5 border border-[#D9D7D2]/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#6E5637]">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>{edu.level} Education</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#49443D]">
                    <Calendar
                      className="w-3.5 h-3.5 text-[#6E5637]"
                      aria-hidden="true"
                    />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                  <div>
                    <p className="font-display font-bold uppercase text-xl tracking-[-0.01em] text-[#161513]">
                      {edu.institution}
                    </p>
                    <p className="text-sm font-medium text-[#242424]">
                      {edu.degree}
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#49443D] shrink-0">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#6E5637]"
                      aria-hidden="true"
                    />
                    <span>{edu.location}</span>
                  </p>
                </div>
              </div>
            ) : null}

            <div className="mt-8 pt-7 border-t border-[#D9D7D2]/80 flex flex-wrap items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold border border-[#D9D7D2] text-[#161513] hover:border-[#161513] hover:bg-[#F4F3F0] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold border border-[#D9D7D2] text-[#161513] hover:border-[#161513] hover:bg-[#F4F3F0] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email N.S Jayathilake"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9D7D2] text-[#161513] hover:border-[#161513] hover:bg-[#F4F3F0] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <CvActions cv={cv} variant="about" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
