"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import type { CvAvailability } from "@/lib/cv";
import { profileData } from "@/data/profile";
import { CvActions } from "@/components/ui/CvActions";

const navLinks = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "expertise", label: "Expertise", href: "/#expertise" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar({ cv }: { cv: CvAvailability }) {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", "work", "about", "expertise", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 border-b ${scrolled
          ? "bg-[#161513]/92 backdrop-blur-md border-[#A88B65]/30 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.65)]"
          : "bg-[#161513] border-[#A88B65]/15"
        }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6">
        <Link
          href="/#home"
          className="font-display text-2xl font-bold tracking-[-0.03em] text-[#FFFFFF] hover:text-[#C6A477] transition-colors duration-200"
          aria-label="Naduni Jayathilake — Home"
        >
          {profileData.monogram}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {navLinks.map((item) => {
            const isActive =
              pathname === "/"
                ? activeSection === item.id
                : pathname.startsWith("/projects") && item.id === "work";

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 py-1.5 ${isActive
                    ? "text-[#C6A477]"
                    : "text-[#F4F3F0]/90 hover:text-[#C6A477]"
                  }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-active-underline"}
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#DFC39B] to-[#A88B65]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <CvActions cv={cv} variant="navbar" />
          <Link
            href="/#contact"
            className="px-5 py-2 rounded-full text-sm font-medium border border-[#A88B65]/50 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-all duration-200"
          >
            Hire / Connect
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#A88B65]/35 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#161513]/98 backdrop-blur-md border-t border-[#A88B65]/25"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col px-5 py-5 space-y-1.5"
            >
              {navLinks.map((item) => {
                const isActive =
                  pathname === "/"
                    ? activeSection === item.id
                    : pathname.startsWith("/projects") && item.id === "work";

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-[15px] font-medium py-2.5 border-b border-[#49443D]/40 transition-colors ${isActive
                        ? "text-[#C6A477]"
                        : "text-[#F4F3F0] hover:text-[#C6A477]"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 flex flex-wrap gap-3">
                <CvActions cv={cv} variant="navbar" />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
