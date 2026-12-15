
"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = portfolioData.navigation
        .map((item) => item.href.replace("#", ""))
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      let currentSection = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= 200 && rect.bottom > 200) {
          currentSection = section.id;
          break;
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 ${isScrolled
            ? "bg-[#06080d]/95 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-2xl shadow-black/40"
            : "bg-transparent py-5"
          }`}
        style={{ zIndex: 1000 }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">

            {/* Brand */}
            <a
              href="#"
              onClick={closeMenu}
              className="group flex items-center gap-1.5 text-xl font-bold tracking-tight text-white shrink-0"
              aria-label="Muhammad Ahsan Arshad - Home"
            >
              <span className="font-semibold text-slate-100">
                AHsan
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            </a>

            {/* Desktop Navigation - unchanged */}
            <nav className="hidden xl:flex items-center space-x-1 border border-white/[0.06] bg-[#0c101a]/70 backdrop-blur-md px-3 py-1.5 rounded-full">
              {portfolioData.navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`px-3 py-1.5 text-xs font-medium tracking-wide rounded-full whitespace-nowrap transition-all ${isActive
                        ? "text-blue-300 bg-blue-600/20"
                        : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]"
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Actions - unchanged */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-blue-400 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </div>

            {/* Mobile and Tablet Controls */}
            <div className="flex xl:hidden items-center gap-2 shrink-0">
              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-blue-400"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                className="p-2.5 rounded-lg text-slate-300 hover:text-white border border-white/[0.1] bg-white/[0.05] transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 flex flex-col bg-[#06080d] text-white"
          style={{
            zIndex: 1100,
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
            animation: "mobileMenuFadeIn 250ms ease-out",
          }}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between px-6 sm:px-10 py-6 border-b border-white/[0.08]">
            <a
              href="#"
              onClick={closeMenu}
              className="flex items-center gap-1.5 text-xl font-bold tracking-tight"
            >
              <span className="text-slate-100">AHsan</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            </a>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.05] text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center px-7 sm:px-12 py-8 overflow-y-auto">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-8">
              Navigation
            </p>

            <nav className="flex flex-col gap-2 sm:gap-4">
              {portfolioData.navigation.map((item, index) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex items-center justify-between py-3 sm:py-4 border-b border-white/[0.07] transition-all duration-200 ${isActive
                        ? "text-blue-400"
                        : "text-slate-200 hover:text-white"
                      }`}
                  >
                    <div className="flex items-center gap-5 sm:gap-7">
                      <span className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-2xl sm:text-4xl font-semibold tracking-tight">
                        {item.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 sm:w-6 sm:h-6 transition-all duration-200 ${isActive
                          ? "text-blue-400"
                          : "text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1"
                        }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions */}
          <div className="px-7 sm:px-12 py-7 border-t border-white/[0.08]">
            <a
              href={portfolioData.personal.cvFile}
              download="Muhammad-Ahsan-Business-Development-CV.pdf"
              onClick={closeMenu}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              Download My CV
            </a>

            <a
              href={portfolioData.personal.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 mt-4 py-3 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
              Connect on LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <p className="text-center text-[10px] text-slate-600 mt-5 tracking-wider">
              MUHAMMAD AHSAN ARSHAD
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes mobileMenuFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #mobile-navigation {
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}
