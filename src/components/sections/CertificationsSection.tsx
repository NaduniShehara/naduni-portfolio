"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Award, ChevronDown, ExternalLink, Eye } from "lucide-react";
import { certificationsData } from "@/data/certifications";
import type { CertificationItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  CertificateModal,
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

function CertificateCard({
  cert,
  onSelect,
}: {
  cert: CertificationItem;
  onSelect: (item: CertificateModalItem) => void;
}) {
  const modalPayload: CertificateModalItem = {
    title: cert.title,
    issuer: cert.issuer,
    date: cert.issueDate,
    credentialType: cert.credentialType,
    certificateId: cert.certificateId,
    verificationUrl: cert.verificationUrl,
    previewImage: cert.previewImage,
    documentPath: cert.documentPath,
    isPdf: cert.isPdf,
  };

  return (
    <article className="h-full rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D9D7D2]/80 shadow-[0_8px_24px_-14px_rgba(22,21,19,0.08)] transition-[transform,box-shadow,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#A88B65] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_18px_40px_-14px_rgba(22,21,19,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 flex flex-col justify-between group">
      <div>
        <button
          type="button"
          onClick={() => onSelect(modalPayload)}
          aria-label={`Preview ${cert.title} certificate`}
          className="relative block w-full aspect-[16/10] bg-[#FAFAF8] overflow-hidden border-b border-[#D9D7D2]/75 cursor-pointer"
        >
          <Image
            src={cert.previewImage}
            alt={`${cert.title} certificate issued by ${cert.issuer}`}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain p-3 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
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
          onClick={() => onSelect(modalPayload)}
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
    </article>
  );
}

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] =
    useState<CertificateModalItem | null>(null);
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const totalCount = certificationsData.length;
  const featuredCerts = certificationsData.filter((cert) => cert.isFeatured);
  const initialCerts =
    featuredCerts.length > 0 ? featuredCerts : certificationsData.slice(0, 3);
  const initialIds = new Set(initialCerts.map((cert) => cert.id));
  const extraCerts = certificationsData.filter(
    (cert) => !initialIds.has(cert.id)
  );
  const remainingCount = extraCerts.length;

  return (
    <section
      id="certifications"
      className="bg-[#F4F3F0] text-[#242424] py-20 sm:py-28 border-b border-[#D9D7D2]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <Reveal>
            <SectionHeading
              title="Certifications & learning."
              subtitle="Verified coursework and participation credentials across AI/ML engineering, agentic AI, large language models, data foundations, and IoT."
              theme="light"
            />
          </Reveal>

          <Reveal delay={0.05} className="shrink-0">
            <p className="text-[13.5px] font-medium text-[#49443D] tabular-nums">
              Showing {showAll ? totalCount : initialCerts.length} of{" "}
              {totalCount} certifications
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {initialCerts.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.04} className="h-full">
              <CertificateCard cert={cert} onSelect={setSelectedCert} />
            </Reveal>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showAll && remainingCount > 0 ? (
            <motion.div
              id="more-certifications-grid"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
            >
              {extraCerts.map((cert) => (
                <div key={cert.id} className="h-full">
                  <CertificateCard cert={cert} onSelect={setSelectedCert} />
                </div>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {remainingCount > 0 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="more-certifications-grid"
              className="group/btn inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold border border-[#A88B65] bg-[#FFFFFF] text-[#161513] hover:bg-[#29241F] hover:text-[#FFFFFF] hover:border-[#29241F] shadow-[0_6px_18px_-10px_rgba(22,21,19,0.14)] transition-colors duration-200 cursor-pointer"
            >
              <span>
                {showAll ? "View less" : "View more certifications"}
              </span>
              {!showAll ? (
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[#F4F3F0] text-[#6E5637] group-hover/btn:bg-[#C6A477]/20 group-hover/btn:text-[#C6A477] transition-colors tabular-nums">
                  +{remainingCount}
                </span>
              ) : null}
              <ChevronDown
                className={`w-4 h-4 text-[#A88B65] group-hover/btn:text-[#C6A477] transition-transform duration-300 motion-reduce:transition-none ${
                  showAll ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        ) : null}
      </div>

      <CertificateModal
        item={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
