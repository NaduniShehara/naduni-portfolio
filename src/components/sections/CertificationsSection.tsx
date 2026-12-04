"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, Eye } from "lucide-react";
import { certificationsData } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  CertificateModal,
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] =
    useState<CertificateModalItem | null>(null);

  return (
    <section
      id="certifications"
      className="bg-[#F4F3F0] text-[#242424] py-20 sm:py-28 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            title="Certifications & learning."
            subtitle="Verified coursework and completion credentials across agentic AI, large language models, AI/ML engineering, and data foundations."
            theme="light"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {certificationsData.map((cert, index) => (
            <Reveal
              key={cert.id}
              delay={index * 0.04}
              className="h-full rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D9D7D2]/80 shadow-[0_8px_24px_-14px_rgba(22,21,19,0.08)] hover:border-[#A88B65]/70 hover:shadow-[0_14px_32px_-16px_rgba(22,21,19,0.12)] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCert({
                      title: cert.title,
                      issuer: cert.issuer,
                      date: cert.issueDate,
                      credentialType: cert.credentialType,
                      certificateId: cert.certificateId,
                      verificationUrl: cert.verificationUrl,
                      previewImage: cert.previewImage,
                      documentPath: cert.documentPath,
                      isPdf: cert.isPdf,
                    })
                  }
                  aria-label={`Preview ${cert.title} certificate`}
                  className="relative block w-full aspect-[16/10] bg-[#FAFAF8] overflow-hidden border-b border-[#D9D7D2]/75 cursor-pointer"
                >
                  <Image
                    src={cert.previewImage}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[13px] text-[#6E5637] font-semibold">
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{cert.credentialType}</span>
                  </div>

                  <h3 className="mt-2 font-display font-bold text-[1.15rem] sm:text-[1.2rem] tracking-[-0.015em] leading-snug text-[#161513]">
                    {cert.title}
                  </h3>

                  <div className="mt-3 space-y-0.5 text-[13.5px] text-[#49443D]">
                    <p className="font-semibold text-[#242424]">{cert.issuer}</p>
                    <p>Issued {cert.issueDate}</p>
                    {cert.certificateId ? (
                      <p className="text-[13px]">
                        Certificate ID: {cert.certificateId}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 min-h-[68px] border-t border-[#D9D7D2]/55 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCert({
                      title: cert.title,
                      issuer: cert.issuer,
                      date: cert.issueDate,
                      credentialType: cert.credentialType,
                      certificateId: cert.certificateId,
                      verificationUrl: cert.verificationUrl,
                      previewImage: cert.previewImage,
                      documentPath: cert.documentPath,
                      isPdf: cert.isPdf,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#6E5637] hover:text-[#161513] underline decoration-[#A88B65]/45 underline-offset-4 hover:decoration-[#161513] transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificateModal
        item={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
