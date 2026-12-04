"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, FileDown, X } from "lucide-react";

export interface CertificateModalItem {
  title: string;
  issuer: string;
  date: string;
  credentialType?: string;
  certificateId?: string;
  verificationUrl?: string;
  previewImage: string;
  documentPath: string;
  isPdf: boolean;
}

interface CertificateModalProps {
  item: CertificateModalItem | null;
  onClose: () => void;
}

export function CertificateModal({ item, onClose }: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/92 backdrop-blur-xs p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl flex flex-col bg-[#F4F3F0] border border-[#A88B65]/45 shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-[#161513] text-[#FFFFFF] border-b border-[#A88B65]/25">
          <div>
            {item.credentialType ? (
              <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#C6A477]">
                {item.credentialType}
              </p>
            ) : null}
            <h3
              id="certificate-modal-title"
              className="mt-1 font-display font-semibold text-xl sm:text-2xl tracking-[-0.015em] text-[#FFFFFF]"
            >
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-[#D9D7D2]">
              {item.issuer} · {item.date}
              {item.certificateId ? ` · ID: ${item.certificateId}` : ""}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex-1 overflow-auto bg-[#F4F3F0] p-4 sm:p-6 flex items-center justify-center">
          <div className="relative w-full max-w-3xl aspect-[1.414/1] rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D9D7D2] shadow-sm">
            <Image
              src={item.previewImage}
              alt={`${item.title} credential issued by ${item.issuer}`}
              fill
              sizes="(max-width: 768px) 95vw, 820px"
              className="object-contain p-2"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 bg-[#FFFFFF] border-t border-[#D9D7D2]">
          <span className="text-xs text-[#49443D]">
            Original credential preserved exactly as issued.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {item.verificationUrl ? (
              <a
                href={item.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] transition-colors"
              >
                <span>Verify Credential</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={item.documentPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold border border-[#161513]/25 text-[#161513] hover:border-[#161513] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{item.isPdf ? "Open Original PDF" : "Open Full Image"}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
