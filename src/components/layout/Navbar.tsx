"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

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
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${scrolled
          ? "bg-[#161513]/95 backdrop-blur-md border-[#A88B65]/25"
          : "bg-[#161513] border-[#A88B65]/15"
        }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6">
        <Link
          href="/#home"
          className="font-serif text-2xl sm:text-[1.75rem] font-semibold tracking-[0.06em] text-[#FFFFFF] hover:text-[#C6A477] transition-colors"
          aria-label="N.S Jayathilake — Home"
        >
          {profileData.monogram}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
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
                className={`relative text-[11px] uppercase tracking-[0.2em] font-medium transition-colors py-1.5 ${isActive
                    ? "text-[#C6A477]"
                    : "text-[#F4F3F0]/85 hover:text-[#FFFFFF]"
                  }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C6A477] transition-transform duration-200 origin-left ${isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <CvActions cv={cv} variant="navbar" />
          <Link
            href="/#contact"
            className="px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold border border-[#A88B65]/50 text-[#F4F3F0] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-all duration-200"
          >
            Hire / Connect
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="md:hidden bg-[#161513] border-t border-[#A88B65]/25 px-5 py-6"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-3"
          >
            {navLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.22em] font-medium text-[#F4F3F0] hover:text-[#C6A477] py-2 border-b border-[#49443D]/45"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-wrap gap-3">
              <CvActions cv={cv} variant="navbar" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
