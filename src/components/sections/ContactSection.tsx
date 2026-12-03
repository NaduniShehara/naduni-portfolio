"use client";

import { useState, type FormEvent } from "react";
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isEndpointConfigured = FORMSPREE_ENDPOINT.length > 0;

  const mailtoHref = `mailto:${profileData.social.email}?subject=${encodeURIComponent(
    subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isEndpointConfigured) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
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
      className="bg-[#161513] text-[#FFFFFF] py-20 sm:py-28 border-b border-[#A88B65]/20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#A88B65]/25 overflow-hidden shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)]">
          {/* Left Deep Espresso Panel */}
          <Reveal className="lg:col-span-5 min-w-0 bg-[#29241F] p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C6A477]">
                <span aria-hidden="true" className="h-px w-8 bg-[#C6A477]" />
                <span>Get in Touch</span>
              </div>

              <h2 className="mt-5 font-display font-bold uppercase tracking-[-0.015em] leading-[0.95] text-[clamp(2.2rem,4.5vw,3.9rem)] text-[#FFFFFF] break-words">
                LET&apos;S BUILD
                <span className="block">SOMETHING</span>
                <span className="block text-[#C6A477]">MEANINGFUL.</span>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#D9D7D2]">
                {profileData.contactSubheading}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#A88B65]/20 space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#C6A477] mb-1.5">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profileData.social.email}`}
                    className="inline-flex items-center gap-2 text-sm text-[#FFFFFF] hover:text-[#C6A477] transition-colors break-all"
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
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold border border-[#A88B65]/40 text-[#C6A477] hover:border-[#C6A477] transition-colors cursor-pointer"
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
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#C6A477] mb-1.5">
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

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold border border-[#A88B65]/45 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold border border-[#A88B65]/45 text-[#FFFFFF] hover:border-[#C6A477] hover:text-[#C6A477] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Pure White Form Panel */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 min-w-0 bg-[#FFFFFF] text-[#242424] p-8 sm:p-10 lg:p-12"
          >
            <div className="pb-5 border-b border-[#D9D7D2]/80">
              <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#6E5637]">
                Direct Inquiry
              </p>
              <h3 className="mt-1.5 font-display font-bold uppercase text-3xl tracking-[-0.01em] text-[#161513]">
                Send a Message
              </h3>
            </div>

            {!isEndpointConfigured ? (
              <div className="mt-5 rounded-lg px-4 py-3 bg-[#F4F3F0] text-xs leading-relaxed text-[#49443D] flex items-start gap-2.5">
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

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#49443D] mb-2"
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
                    className="w-full px-4 py-3 rounded-lg text-sm bg-[#F4F3F0]/55 text-[#242424] border border-[#D9D7D2] focus:border-[#161513] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#49443D] mb-2"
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
                    className="w-full px-4 py-3 rounded-lg text-sm bg-[#F4F3F0]/55 text-[#242424] border border-[#D9D7D2] focus:border-[#161513] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#49443D] mb-2"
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
                  className="w-full px-4 py-3 rounded-lg text-sm bg-[#F4F3F0]/55 text-[#242424] border border-[#D9D7D2] focus:border-[#161513] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#49443D] mb-2"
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
                  className="w-full px-4 py-3 rounded-lg text-sm bg-[#F4F3F0]/55 text-[#242424] border border-[#D9D7D2] focus:border-[#161513] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-y"
                />
              </div>

              {status === "success" ? (
                <p
                  role="status"
                  className="rounded-lg p-3.5 text-xs font-medium bg-[#F4F3F0] border border-[#6E5637] text-[#161513]"
                >
                  Thank you. Your message has been sent successfully.
                </p>
              ) : null}

              {status === "error" ? (
                <p
                  role="alert"
                  className="rounded-lg p-3.5 text-xs font-medium bg-[#F4F3F0] border border-[#49443D] text-[#161513]"
                >
                  {errorMessage}
                </p>
              ) : null}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                {isEndpointConfigured ? (
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C6A477]" aria-hidden="true" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </button>
                ) : null}

                <a
                  href={mailtoHref}
                  className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors ${
                    isEndpointConfigured
                      ? "border border-[#D9D7D2] text-[#161513] hover:border-[#161513]"
                      : "bg-[#161513] text-[#FFFFFF] hover:bg-[#29241F]"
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
