"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Eye, Users } from "lucide-react";
import { leadershipData } from "@/data/leadership";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  CertificateModal,
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

export function LeadershipSection() {
  const [selectedRecognition, setSelectedRecognition] =
    useState<CertificateModalItem | null>(null);

  const { currentRole, previousRoles, recognition } = leadershipData;

  return (
    <section
      id="leadership"
      className="bg-[#FFFFFF] text-[#242424] py-20 sm:py-28 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Open Leadership Timeline (No Heavy Enclosing Box) */}
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Community & Service"
              title={leadershipData.sectionTitle}
              subtitle="Leadership and voluntary engagement within the IEEE student community."
              theme="light"
            />

            <div className="mt-10 relative pl-7 space-y-8 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[#D9D7D2]">
              {/* Current Role */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-7 top-1.5 w-3.5 h-3.5 rounded-full bg-[#C6A477] ring-4 ring-[#F4F3F0]"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#6E5637]">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{currentRole.status}</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#C6A477]">
                    IEEE
                  </span>
                </div>
                <h3 className="mt-2 font-display font-bold uppercase text-3xl tracking-[-0.01em] leading-tight text-[#161513]">
                  {currentRole.role}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#49443D]">
                  {currentRole.branch}
                </p>
              </div>

              {/* Previous Roles */}
              {previousRoles.map((role, idx) => (
                <div key={role} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-2 w-3.5 h-3.5 rounded-full bg-[#FFFFFF] border-2 border-[#A88B65]"
                  />
                  <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#6E5637]">
                    Previous Role · 0{idx + 1}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#161513]">
                    {role}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Refined Certificate Recognition Card */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden bg-[#F4F3F0]/80 border border-[#D9D7D2]/80 shadow-[0_12px_34px_-16px_rgba(22,21,19,0.09)] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D9D7D2]">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6E5637] font-semibold">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Recognition</span>
                </span>
                <span className="text-xs font-medium text-[#49443D]">
                  {recognition.date}
                </span>
              </div>

              <h3 className="mt-5 font-display font-bold uppercase text-2xl sm:text-3xl tracking-[-0.01em] leading-tight text-[#161513]">
                {recognition.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#49443D]">
                Issued by {recognition.issuer}
              </p>

              <button
                type="button"
                onClick={() =>
                  setSelectedRecognition({
                    title: recognition.title,
                    issuer: recognition.issuer,
                    date: recognition.date,
                    credentialType: "Voluntary Service Recognition",
                    previewImage: recognition.previewImage,
                    documentPath: recognition.documentPath,
                    isPdf: true,
                  })
                }
                aria-label="Preview Certificate of Appreciation"
                className="mt-5 relative block w-full aspect-[16/10] rounded-lg bg-[#FFFFFF] border border-[#D9D7D2]/80 overflow-hidden group cursor-pointer"
              >
                <Image
                  src={recognition.previewImage}
                  alt="IEEE Certificate of Appreciation for Voluntary Service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedRecognition({
                      title: recognition.title,
                      issuer: recognition.issuer,
                      date: recognition.date,
                      credentialType: "Voluntary Service Recognition",
                      previewImage: recognition.previewImage,
                      documentPath: recognition.documentPath,
                      isPdf: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Recognition Certificate</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <CertificateModal
        item={selectedRecognition}
        onClose={() => setSelectedRecognition(null)}
      />
    </section>
  );
}
