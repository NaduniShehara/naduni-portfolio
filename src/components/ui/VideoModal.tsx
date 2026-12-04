"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoSrc: string;
  posterSrc?: string;
}

export function VideoModal({
  isOpen,
  onClose,
  title,
  videoSrc,
  posterSrc,
}: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const videoEl = videoRef.current;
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
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/92 backdrop-blur-xs p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#161513] border border-[#A88B65]/35 shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#A88B65]/25 bg-[#29241F]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#C6A477]">
              Project Demonstration
            </p>
            <h3
              id="video-modal-title"
              className="mt-0.5 font-display font-semibold text-lg sm:text-xl tracking-[-0.015em] text-[#FFFFFF]"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-black aspect-video w-full">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            controls
            playsInline
            preload="none"
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>
      </div>
    </div>
  );
}
