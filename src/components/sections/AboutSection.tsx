import Image from "next/image";
import { GraduationCap, Calendar, MapPin, Mail } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { educationData } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CvActions } from "@/components/ui/CvActions";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import aboutExpoImg from "../../../public/images/profile/about-expo.jpeg";
import aboutCampusImg from "../../../public/images/profile/about-campus.jpeg";
import aboutPortraitImg from "../../../public/images/profile/about-portrait.jpeg";

export function AboutSection({ cv }: { cv: CvAvailability }) {
  const edu = educationData[0];

  return (
    <section
      id="about"
      className="bg-[#FFFFFF] text-[#242424] py-20 sm:py-28 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Asymmetric Three-Photo Editorial Collage */}
          <Reveal className="lg:col-span-6">
            <div className="relative max-w-[540px] mx-auto lg:mx-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_45%_50%,rgba(198,164,119,0.14),transparent_70%)]"
              />
              <div className="relative grid grid-cols-2 sm:grid-cols-[1.24fr_1fr] sm:grid-rows-2 gap-3.5 sm:gap-4">
                {/* Main Large Left Image */}
                <div className="col-span-2 sm:col-span-1 sm:row-span-2 relative aspect-[4/5] sm:aspect-auto sm:h-full w-full overflow-hidden rounded-2xl bg-[#F4F3F0] ring-1 ring-[#A88B65]/20 shadow-[0_20px_48px_-20px_rgba(22,21,19,0.22)] transition-[transform,box-shadow,ring-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:ring-[#C6A477]/55 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_28px_56px_-18px_rgba(22,21,19,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 group">
                  <Image
                    src={aboutExpoImg}
                    alt={`${profileData.displayName} at UWU Expo 2025 representing Computer Science and Technology`}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 310px"
                    className="object-cover object-[50%_38%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                {/* Top-Right Image */}
                <div className="relative aspect-[4/5] sm:aspect-[11/10] w-full overflow-hidden rounded-2xl bg-[#F4F3F0] ring-1 ring-[#A88B65]/20 shadow-[0_18px_40px_-18px_rgba(22,21,19,0.2)] transition-[transform,box-shadow,ring-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:ring-[#C6A477]/55 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_24px_48px_-16px_rgba(22,21,19,0.26)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 group">
                  <Image
                    src={aboutCampusImg}
                    alt={`${profileData.displayName} in IEEE Student Branch attire on campus`}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 38vw, 240px"
                    className="object-cover object-[50%_18%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                {/* Bottom-Right Image */}
                <div className="relative aspect-[4/5] sm:aspect-[11/10] w-full overflow-hidden rounded-2xl bg-[#F4F3F0] ring-1 ring-[#A88B65]/20 shadow-[0_18px_40px_-18px_rgba(22,21,19,0.2)] transition-[transform,box-shadow,ring-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:ring-[#C6A477]/55 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_24px_48px_-16px_rgba(22,21,19,0.26)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 group">
                  <Image
                    src={aboutPortraitImg}
                    alt={`${profileData.displayName} portrait outdoors at university campus`}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 38vw, 240px"
                    className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Open Editorial Narrative + Rule-Separated Academic Block */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <SectionHeading
              title={profileData.aboutTitle}
              theme="light"
            />

            <div className="mt-6 space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#49443D]">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {edu ? (
              <div className="mt-8 py-5 border-y border-[#D9D7D2]/85">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#6E5637]">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>{edu.level} Education</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#49443D]">
                    <Calendar
                      className="w-3.5 h-3.5 text-[#6E5637]"
                      aria-hidden="true"
                    />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                  <div>
                    <p className="font-display font-bold text-[1.0625rem] tracking-[-0.015em] text-[#161513]">
                      {edu.institution}
                    </p>
                    <p className="text-sm font-medium text-[#242424]">
                      {edu.degree}
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-[13px] text-[#49443D] shrink-0">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#6E5637]"
                      aria-hidden="true"
                    />
                    <span>{edu.location}</span>
                  </p>
                </div>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#F4F3F0] text-[#161513] hover:bg-[#161513] hover:text-[#FFFFFF] transition-colors duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#F4F3F0] text-[#161513] hover:bg-[#161513] hover:text-[#FFFFFF] transition-colors duration-200"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  aria-label="Email Naduni Jayathilake"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F3F0] text-[#161513] hover:bg-[#161513] hover:text-[#FFFFFF] transition-colors duration-200"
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
