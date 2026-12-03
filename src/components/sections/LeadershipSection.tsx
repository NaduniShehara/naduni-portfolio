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
      className="bg-[#FFFFFF] text-[#242424] py-20 sm:py-24 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Community & Service"
            title={leadershipData.sectionTitle}
            subtitle="Leadership and voluntary engagement within the IEEE student community."
            theme="light"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Leadership Roles */}
          <Reveal className="lg:col-span-6 bg-[#F4F3F0] border border-[#D9D7D2] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D9D7D2]">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6E5637] font-semibold">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>{currentRole.status}</span>
                </span>
                <span className="px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold bg-[#161513] text-[#C6A477]">
                  IEEE
                </span>
              </div>

              <h3 className="mt-6 font-display font-bold uppercase text-3xl tracking-[-0.01em] leading-tight text-[#161513]">
                {currentRole.role}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#49443D]">
                {currentRole.branch}
              </p>

              <div className="mt-8 pt-6 border-t border-[#D9D7D2]">
                <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#6E5637] mb-3.5">
                  Previous Roles
                </p>
                <ul className="space-y-2.5">
                  {previousRoles.map((role, idx) => (
                    <li
                      key={role}
                      className="flex items-center justify-between px-4 py-3 bg-[#FFFFFF] border border-[#D9D7D2] text-sm font-medium text-[#242424]"
                    >
                      <span>{role}</span>
                      <span className="font-display font-bold text-base text-[#6E5637] tabular-nums">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Certificate of Appreciation */}
          <Reveal
            delay={0.08}
            className="lg:col-span-6 bg-[#F4F3F0] border border-[#D9D7D2] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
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
                className="mt-5 relative block w-full aspect-[16/10] bg-[#FFFFFF] border border-[#D9D7D2] overflow-hidden group cursor-pointer"
              >
                <Image
                  src={recognition.previewImage}
                  alt="IEEE Certificate of Appreciation for Voluntary Service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            </div>

            <div className="mt-5">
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
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Recognition Certificate</span>
              </button>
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
