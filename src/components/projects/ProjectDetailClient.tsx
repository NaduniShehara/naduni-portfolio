"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { GalleryItem } from "@/types/portfolio";
import { VideoModal } from "@/components/ui/VideoModal";
import { useModalDialog } from "@/hooks/useModalDialog";

interface ProjectDemoHeroProps {
  title: string;
  posterImage: string;
  posterAlt: string;
  demoVideo?: string;
}

export function ProjectDemoMedia({
  title,
  posterImage,
  posterAlt,
  demoVideo,
}: ProjectDemoHeroProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#161513] border border-[#A88B65]/35 shadow-[0_28px_68px_-20px_rgba(0,0,0,0.75)]">
        <Image
          src={posterImage}
          alt={posterAlt}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 1152px"
          className="object-contain object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161513]/55 via-transparent to-transparent"
        />

        {demoVideo ? (
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label={`Play demo video for ${title}`}
            className="absolute inset-0 flex items-end justify-end p-4 sm:p-6 cursor-pointer group"
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#161513]/92 text-[#FFFFFF] border border-[#C6A477]/70 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.7)] group-hover:bg-[#C6A477] group-hover:text-[#161513] transition-colors text-sm font-semibold backdrop-blur-md">
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Play Demo Video</span>
            </span>
          </button>
        ) : null}
      </div>

      {demoVideo ? (
        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          title={title}
          videoSrc={demoVideo}
          posterSrc={posterImage}
        />
      ) : null}
    </>
  );
}

interface ProjectDemoButtonProps {
  title: string;
  demoVideo: string;
  posterImage: string;
}

export function ProjectDemoButton({
  title,
  demoVideo,
  posterImage,
}: ProjectDemoButtonProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setVideoOpen(true)}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#C6A477] text-[#161513] shadow-[0_12px_28px_-12px_rgba(198,164,119,0.5)] hover:bg-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
      >
        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
        <span>Watch Demo Video</span>
      </button>

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={title}
        videoSrc={demoVideo}
        posterSrc={posterImage}
      />
    </>
  );
}

export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeGalleryModal = useCallback(() => setActiveImage(null), []);

  useModalDialog({
    isOpen: Boolean(activeImage),
    onClose: closeGalleryModal,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {items.map((item) => (
          <figure
            key={item.src}
            className="flex flex-col group"
          >
            <button
              type="button"
              onClick={() => setActiveImage(item)}
              aria-label={`Inspect ${item.caption}`}
              className="relative aspect-[4/3] w-full rounded-2xl bg-[#FFFFFF] shadow-[0_12px_28px_-16px_rgba(22,21,19,0.12)] group-hover:shadow-[0_22px_44px_-16px_rgba(22,21,19,0.18)] overflow-hidden cursor-pointer transition-shadow duration-300"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="pt-3 text-xs leading-relaxed text-[#49443D]">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/92 backdrop-blur-xs p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveImage(null);
          }}
        >
          <div
            ref={dialogRef}
            className="relative w-full max-w-4xl rounded-2xl bg-[#FFFFFF] border border-[#A88B65]/40 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#161513] text-[#FFFFFF] border-b border-[#A88B65]/25">
              <p className="text-xs sm:text-sm text-[#F4F3F0]">
                {activeImage.caption}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveImage(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#F4F3F0]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="95vw"
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
