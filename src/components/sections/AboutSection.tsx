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
      className="bg-[#FFFFFF] text-[#242424] py-20 sm:py-24 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Portrait + Compact Academic Panel */}
          <Reveal className="lg:col-span-5">
            <div className="max-w-[440px] mx-auto lg:mx-0">
              <div className="bg-[#F4F3F0] border border-[#D9D7D2] p-4 sm:p-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4F3F0]">
                  <Image
                    src={profileData.portraitPath}
                    alt={profileData.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 400px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>

                {/* Integrated Academic Information Panel */}
                {edu ? (
                  <div className="mt-4 bg-[#FFFFFF] border border-[#D9D7D2] p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#D9D7D2]">
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-semibold text-[#6E5637]">
                        <GraduationCap className="w-4 h-4" aria-hidden="true" />
                        <span>Academic Profile</span>
                      </span>
                      <span className="text-[11px] font-medium text-[#49443D]">
                        {edu.level}
                      </span>
                    </div>

                    <div>
                      <p className="font-display font-bold uppercase text-xl tracking-[-0.01em] text-[#161513]">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#242424]">
                        {edu.degree}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1 text-xs text-[#49443D]">
                      <p className="inline-flex items-center gap-2">
                        <Calendar
                          className="w-3.5 h-3.5 text-[#6E5637] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{edu.period}</span>
                      </p>
                      <p className="inline-flex items-center gap-2">
                        <MapPin
                          className="w-3.5 h-3.5 text-[#6E5637] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{edu.location}</span>
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SectionHeading
              eyebrow="The Person Behind the Code"
              title={profileData.aboutTitle}
              theme="light"
            />

            <div className="mt-7 space-y-5 text-[15.5px] sm:text-base leading-[1.8] text-[#49443D]">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 pt-7 border-t border-[#D9D7D2] flex flex-wrap items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold border border-[#D9D7D2] text-[#161513] hover:border-[#161513] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold border border-[#D9D7D2] text-[#161513] hover:border-[#161513] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email N.S Jayathilake"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#D9D7D2] text-[#161513] hover:border-[#161513] transition-colors"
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
