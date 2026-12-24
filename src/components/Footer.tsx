"use client";

import React, { useEffect, useRef } from "react";
import BrandMark from "@/components/BrandMark";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, Mail, Phone } from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function Footer() {
  const { personal, navigation } = portfolioData;
  const currentYear = new Date().getFullYear();

  const signatureRef = useRef<HTMLDivElement>(null);

  // Scroll-driven curtain and staggered letter reveal
  useEffect(() => {
    const signature = signatureRef.current;

    if (!signature) return;

    const cover = signature.previousElementSibling;

    if (!cover) return;

    const letters = Array.from(
      signature.querySelectorAll<HTMLElement>(
        ".footer-signature-letter"
      )
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frame = 0;

    const update = () => {
      frame = 0;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight -
            cover.getBoundingClientRect().bottom) /
          Math.max(signature.offsetHeight, 1)
        )
      );

      letters.forEach((letter, index) => {
        const delay = 0.12 + index * 0.018;

        const raw = reducedMotion.matches
          ? 1
          : Math.min(
            1,
            Math.max(0, (progress - delay) / 0.62)
          );

        const eased = 1 - Math.pow(1 - raw, 2);

        letter.style.setProperty(
          "--letter-progress",
          String(eased)
        );
      });
    };

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", schedule);

    reducedMotion.addEventListener("change", schedule);

    const observer = new ResizeObserver(schedule);
    observer.observe(signature);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      reducedMotion.removeEventListener(
        "change",
        schedule
      );

      observer.disconnect();
    };
  }, []);

  // Interactive cursor-following typography wave
  const handleSignatureMove = (
    event: React.PointerEvent<HTMLSpanElement>
  ) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const letters =
      event.currentTarget.querySelectorAll<HTMLElement>(
        ".footer-signature-letter"
      );

    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;

      const distance = Math.abs(
        event.clientX - centerX
      );

      const radius = Math.max(rect.width * 3, 40);

      const strength = Math.max(
        0,
        1 - distance / radius
      );

      const wave = Math.pow(strength, 2);

      letter.style.setProperty(
        "--letter-lift",
        `${-wave * 0.18}em`
      );

      letter.style.setProperty(
        "--letter-glow",
        String(1 + wave * 0.35)
      );
    });
  };

  // Smoothly return letters to their resting position
  const handleSignatureLeave = (
    event: React.PointerEvent<HTMLSpanElement>
  ) => {
    event.currentTarget
      .querySelectorAll<HTMLElement>(
        ".footer-signature-letter"
      )
      .forEach((letter) => {
        letter.style.setProperty(
          "--letter-lift",
          "0em"
        );

        letter.style.setProperty(
          "--letter-glow",
          "1"
        );
      });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-curtain relative bg-theme-footer border-t border-theme-interaction/[0.08] text-theme-muted text-xs">

      {/* Existing Footer */}
      <div className="footer-curtain-cover">
        <div className="portfolio-container py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-theme-interaction/[0.06] items-start">

            {/* Brand & Editorial Tagline */}
            <div className="md:col-span-5 space-y-4">
              <BrandMark />

              <p className="text-sm text-theme-secondary max-w-sm leading-relaxed">
                Building connections between business opportunities and technological innovation.
              </p>

              <div className="pt-2 text-xs text-theme-muted">
                Personal professional portfolio of{" "}
                <span className="text-theme-subheading font-semibold">
                  {personal.name}
                </span>.
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-theme-secondary mb-4">
                Navigation
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-theme-muted hover:text-theme-ink transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Connect & Back-to-Top */}
            <div className="md:col-span-3 flex flex-col justify-between h-full space-y-6 md:space-y-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-theme-secondary mb-4">
                  Professional Channels
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href={personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-full bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-secondary hover:text-theme-accent hover:border-blue-500/40 transition-all"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={`mailto:${personal.contact.email}`}
                    aria-label="Send Email"
                    className="p-2.5 rounded-full bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-secondary hover:text-theme-accent hover:border-blue-500/40 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>

                  <a
                    href={`tel:${personal.contact.phoneRaw}`}
                    aria-label="Call Telephone"
                    className="p-2.5 rounded-full bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-secondary hover:text-theme-accent hover:border-blue-500/40 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-theme-interaction/[0.03] border border-theme-interaction/[0.08] text-theme-secondary hover:text-theme-ink hover:bg-theme-interaction/[0.06] transition-all cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Back to Top</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Copyright Line */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-theme-muted">
            <p>
              © {currentYear} Muhammad Ahsan Arshad. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Cinematic Interactive Signature Reveal */}
      <div
        ref={signatureRef}
        className="footer-signature"
        aria-hidden="true"
      >
        <span
          className="footer-signature-name"
          onPointerMove={handleSignatureMove}
          onPointerLeave={handleSignatureLeave}
        >
          {["MUHAMMAD", "AHSAN"].map(
            (word, wordIndex) => (
              <span
                key={wordIndex}
                className="footer-signature-word"
              >
                {word.split("").map((letter, index) => (
                  <span
                    key={index}
                    className="footer-signature-letter"
                  >
                    {letter}
                  </span>
                ))}
              </span>
            )
          )}
        </span>
      </div>
    </footer>
  );
}