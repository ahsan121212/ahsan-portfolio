"use client";

import React, { useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { meetingBookingUrl } from "@/data/booking";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function Contact() {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const sendingRef = useRef(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(16_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        throw new Error(typeof result?.message === "string" ? result.message : "Unable to send your inquiry. Please try again.");
      }
      setStatus("success");
      setFeedback("Thank you! Your inquiry has been sent successfully. I'll be in touch.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setWebsite("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error && err.name !== "TimeoutError" && err.name !== "AbortError" ? err.message : "The request timed out. Please check your connection and try again.");
    } finally {
      sendingRef.current = false;
    }
  };

  return (
    <section id="contact" className="portfolio-section bg-theme-section border-t border-theme-interaction/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">GET IN TOUCH</div>
          <h2 className="section-title">
            Let&apos;s Connect and Explore Opportunities.
          </h2>
          <p className="section-description">
            Interested in discussing business opportunities, technology, AI, or potential collaborations? I&apos;d be happy to connect.
          </p>
        </div>

        {/* Direct scheduling via Microsoft Bookings */}
        <div data-reveal className="booking-panel relative mb-8 overflow-hidden rounded-2xl border border-theme-accent/25 bg-theme-card p-5 sm:p-8 lg:p-9 portfolio-card-shadow">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <CalendarDays className="h-6 w-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-2xl font-bold tracking-tight text-theme-ink sm:text-3xl">Schedule a Meeting</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-theme-secondary sm:text-base">
                  Interested in discussing a business opportunity, potential collaboration, or technology initiative? Choose a convenient time directly through my booking page.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-center">
              <a href={meetingBookingUrl} target="_blank" rel="noopener noreferrer" className="primary-action w-full sm:w-auto">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                Book a Meeting
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
              <span className="text-xs text-theme-muted">Powered by Microsoft Bookings · Opens in a new tab</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Channels */}
          <div data-reveal




            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all portfolio-card-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-theme-blue-tint/40 text-theme-accent border border-theme-blue-edge/30">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium text-theme-muted hover:text-theme-ink bg-theme-interaction/[0.03] hover:bg-theme-interaction/[0.06] border border-theme-interaction/[0.06] transition-all"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-theme-success" />
                      <span className="text-theme-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                Email Address
              </p>
              <a
                href={`mailto:${personal.contact.email}`}
                className="text-base sm:text-lg font-bold text-theme-ink hover:text-theme-accent transition-colors break-all mt-1 block"
              >
                {personal.contact.email}
              </a>
            </div>

            {/* Telephone Card */}
            <div className="p-6 rounded-2xl bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all portfolio-card-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-theme-blue-tint/40 text-theme-accent border border-theme-blue-edge/30">
                  <Phone className="w-5 h-5" />
                </div>
                <a
                  href={`tel:${personal.contact.phoneRaw}`}
                  className="inline-flex items-center gap-1 text-xs text-theme-accent hover:underline"
                >
                  <span>Call directly</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                Telephone / WhatsApp
              </p>
              <a
                href={`tel:${personal.contact.phoneRaw}`}
                className="text-base sm:text-lg font-bold text-theme-ink hover:text-theme-accent transition-colors mt-1 block"
              >
                {personal.contact.phone}
              </a>
            </div>

            {/* LinkedIn Card */}
            <div className="p-6 rounded-2xl bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all portfolio-card-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-theme-blue-tint/40 text-theme-accent border border-theme-blue-edge/30">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-theme-accent hover:underline"
                >
                  <span>View profile</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                LinkedIn Network
              </p>
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-theme-ink hover:text-theme-accent transition-colors mt-1 block"
              >
                in/muhammad-ahsan-bd
              </a>
            </div>

            {/* Location & Status Card */}
            <div className="p-6 rounded-2xl bg-theme-card border border-theme-interaction/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-theme-interaction/[0.03] text-theme-muted">
                  <MapPin className="w-4 h-4 text-theme-accent" />
                </div>
                <div>
                  <p className="text-xs text-theme-muted font-medium">Location</p>
                  <p className="text-sm font-semibold text-theme-ink">{personal.contact.location}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Direct Message Composition Form */}
          <div data-reveal




            className="lg:col-span-7 rounded-2xl p-6 sm:p-10 bg-theme-card border border-theme-interaction/[0.08] portfolio-card-shadow"
          >
            <h3 className="text-xl font-bold text-theme-ink tracking-tight mb-2">
              Send an Inquiry
            </h3>
            <p className="text-sm sm:text-base text-theme-secondary leading-relaxed mb-6">
              Share a few details below and send your inquiry directly to my inbox. No email app is required.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4" aria-busy={status === "sending"}>
              <div className="absolute h-px w-px overflow-hidden opacity-0 pointer-events-none" aria-hidden="true">
                <label htmlFor="contact-website">Website (leave blank)</label>
                <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-theme-secondary mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    maxLength={100}
                    autoComplete="name"
                    disabled={status === "sending"}
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-ink placeholder-theme-quiet text-base focus:outline-none focus:border-blue-500 focus:bg-theme-interaction/[0.05] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-theme-secondary mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    maxLength={254}
                    autoComplete="email"
                    disabled={status === "sending"}
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-ink placeholder-theme-quiet text-base focus:outline-none focus:border-blue-500 focus:bg-theme-interaction/[0.05] transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-theme-secondary mb-1.5">
                  Subject *
                </label>
                <input
                  id="subject"
                  maxLength={150}
                  autoComplete="off"
                  disabled={status === "sending"}
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Business Inquiry / Technology Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-ink placeholder-theme-quiet text-base focus:outline-none focus:border-blue-500 focus:bg-theme-interaction/[0.05] transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-theme-secondary mb-1.5">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  maxLength={3000}
                  autoComplete="off"
                  disabled={status === "sending"}
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your opportunity, organizational challenge, or partnership goals..."
                  className="w-full px-4 py-3 rounded-xl bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-ink placeholder-theme-quiet text-base focus:outline-none focus:border-blue-500 focus:bg-theme-interaction/[0.05] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 light:hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 active:scale-95 cursor-pointer disabled:cursor-wait disabled:opacity-65"
              >
                {status === "sending" ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> : <Send className="w-4 h-4" aria-hidden />}
                <span>{status === "sending" ? "Sending..." : "Send Inquiry"}</span>
              </button>
              {feedback && (
                <div role={status === "error" ? "alert" : "status"} className={`flex items-start gap-2 rounded-xl border p-3 text-sm leading-relaxed ${status === "success" ? "border-theme-success/30 bg-theme-success/10 text-theme-success" : "border-amber-500/30 bg-amber-500/10 text-theme-ink"}`}>
                  {status === "success" ? <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
                  <span>{feedback}</span>
                </div>
              )}
              <p className="text-xs text-theme-muted">Your message and contact details are used to respond to your inquiry.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
