"use client";

import { useCallback, useRef } from "react";
import { X } from "lucide-react";
import { useModalDialog } from "@/hooks/useModalDialog";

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const stopVideo = useCallback(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }, []);

  useModalDialog({
    isOpen,
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
    onCleanup: stopVideo,
  });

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
      <div
        ref={dialogRef}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#161513] border border-[#A88B65]/35 shadow-2xl"
      >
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
