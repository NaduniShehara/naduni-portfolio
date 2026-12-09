"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const isEndpointConfigured = FORMSPREE_ENDPOINT.length > 0;

  const mailtoHref = `mailto:${profileData.social.email}?subject=${encodeURIComponent(
    subject.trim() || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.social.email);
      setCopied(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validateTrimmedFields = () => {
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields before sending.");
      return false;
    }
    setErrorMessage("");
    if (status === "error") setStatus("idle");
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateTrimmedFields()) return;

    if (!isEndpointConfigured) {
      window.location.href = mailtoHref;
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send message at this time.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Submission failed. Please use the direct email option."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#161513] text-[#FFFFFF] py-20 sm:py-28 border-b border-[#A88B65]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(198,164,119,0.09),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Open Editorial Column directly on obsidian canvas */}
          <Reveal className="lg:col-span-5 min-w-0 flex flex-col justify-between lg:py-4">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] font-semibold text-[#C6A477]">
                <span aria-hidden="true" className="h-px w-5 bg-[#C6A477]" />
                <span>Get in Touch</span>
              </div>

              <h2 className="mt-4 font-display font-bold tracking-[-0.028em] leading-[1.08] text-[clamp(2.05rem,3.4vw,2.95rem)] text-[#FFFFFF] break-words">
                Let&apos;s build
                <span className="block gold-shimmer-text pb-0.5">something meaningful.</span>
              </h2>

              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#D9D7D2]">
                {profileData.contactSubheading}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#A88B65]/20 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#C6A477] mb-1.5">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profileData.social.email}`}
                    className="inline-flex items-center gap-2 text-sm text-[#FFFFFF] hover:text-[#C6A477] transition-colors break-words"
                  >
                    <Mail
                      className="w-4 h-4 text-[#C6A477] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{profileData.social.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#29241F] text-[#C6A477] hover:bg-[#C6A477] hover:text-[#161513] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#C6A477] mb-1.5">
                  Location
                </p>
                <p className="inline-flex items-center gap-2 text-sm text-[#F4F3F0]">
                  <MapPin
                    className="w-4 h-4 text-[#C6A477] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{profileData.location}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-[#A88B65]/40 text-[#FFFFFF] hover:border-[#C6A477] hover:bg-[#29241F] hover:text-[#C6A477] transition-colors duration-200"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Elevated Form Sheet */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 min-w-0 rounded-3xl bg-[#FFFFFF] text-[#242424] p-8 sm:p-10 lg:p-12 shadow-[0_32px_76px_-24px_rgba(0,0,0,0.65)]"
          >
            <div className="pb-5 border-b border-[#D9D7D2]/80">
              <p className="text-xs font-semibold text-[#6E5637]">
                Direct Inquiry
              </p>
              <h3 className="mt-1 font-display font-bold text-2xl tracking-[-0.02em] text-[#161513]">
                Send a message
              </h3>
            </div>

            {!isEndpointConfigured ? (
              <div className="mt-5 rounded-xl px-4 py-3 bg-[#F4F3F0]/80 text-xs leading-relaxed text-[#49443D] flex items-start gap-2.5">
                <AlertCircle
                  className="w-4 h-4 text-[#6E5637] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <span className="font-semibold text-[#161513]">
                    Direct Email Mode:
                  </span>{" "}
                  Complete the fields below and select{" "}
                  <span className="font-semibold text-[#161513]">
                    Send via Email Client
                  </span>{" "}
                  to compose directly to {profileData.social.email}.
                </p>
              </div>
            ) : null}

            <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#49443D] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F3F0]/85 text-[#242424] border border-transparent focus:border-[#C6A477] focus:ring-2 focus:ring-[#C6A477]/20 focus:bg-[#FFFFFF] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#49443D] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F3F0]/85 text-[#242424] border border-transparent focus:border-[#C6A477] focus:ring-2 focus:ring-[#C6A477]/20 focus:bg-[#FFFFFF] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#49443D] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, project collaboration, or inquiry"
                  className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F3F0]/85 text-[#242424] border border-transparent focus:border-[#C6A477] focus:ring-2 focus:ring-[#C6A477]/20 focus:bg-[#FFFFFF] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#49443D] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your opportunity, project, or question..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F3F0]/85 text-[#242424] border border-transparent focus:border-[#C6A477] focus:ring-2 focus:ring-[#C6A477]/20 focus:bg-[#FFFFFF] focus:outline-none transition-all resize-y"
                />
              </div>

              {status === "success" ? (
                <p
                  role="status"
                  className="rounded-xl p-3.5 text-xs font-medium bg-[#F4F3F0] text-[#161513]"
                >
                  Thank you. Your message has been sent successfully.
                </p>
              ) : null}

              {status === "error" ? (
                <p
                  role="alert"
                  className="rounded-xl p-3.5 text-xs font-medium bg-[#F4F3F0] text-[#161513]"
                >
                  {errorMessage}
                </p>
              ) : null}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                {isEndpointConfigured ? (
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] hover:-translate-y-0.5 disabled:opacity-60 transition-all duration-200 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C6A477]" aria-hidden="true" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </button>
                ) : null}

                <a
                  href={mailtoHref}
                  onClick={(e) => {
                    if (!isEndpointConfigured) {
                      if (
                        (formRef.current && !formRef.current.reportValidity()) ||
                        !validateTrimmedFields()
                      ) {
                        e.preventDefault();
                      }
                    }
                  }}
                  className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 ${isEndpointConfigured
                    ? "border border-[#D9D7D2] text-[#161513] hover:border-[#A88B65] hover:bg-[#F4F3F0]"
                    : "bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] hover:-translate-y-0.5 shadow-[0_12px_28px_-12px_rgba(22,21,19,0.45)]"
                    }`}
                >
                  <Mail className="w-4 h-4 text-[#C6A477]" aria-hidden="true" />
                  <span>
                    {isEndpointConfigured
                      ? "Open Email Client"
                      : "Send via Email Client"}
                  </span>
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
