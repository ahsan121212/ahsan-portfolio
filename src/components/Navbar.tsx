
"use client";

import React, { useState, useEffect, useRef } from "react";
import BrandMark from "@/components/BrandMark";
import { portfolioData } from "@/data/portfolio";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMobileMenuOpen(false);

  // Track the active section of the single-page portfolio.
  useEffect(() => {
    const sections = portfolioData.navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 40);
      const marker = Math.min(240, window.innerHeight * 0.32);
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
        else break;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Automatically close the mobile menu on desktop
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 80rem)");

    const handleResize = () => {
      if (desktopQuery.matches) {
        setMobileMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleResize);

    return () => {
      desktopQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Background scroll locking and keyboard accessibility
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      const focusOutsideMenu =
        !menuRef.current?.contains(document.activeElement);

      if (
        event.shiftKey &&
        (document.activeElement === firstElement || focusOutsideMenu)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement || focusOutsideMenu)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);

      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      if (!window.matchMedia("(min-width: 80rem)").matches) {
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* MAIN NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 ${isScrolled
          ? "bg-theme-page/95 backdrop-blur-xl border-b border-theme-interaction/[0.08] py-3 shadow-2xl shadow-theme-shadow-tone/40"
          : "bg-transparent py-5"
          }`}
        style={{ zIndex: 1000 }}
      >
        <div className="portfolio-navbar-inner w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="portfolio-navbar-row flex items-center justify-between gap-3">

            <BrandMark onClick={closeMenu} />

            {/* Desktop Navigation - Unchanged */}
            <nav className="hidden xl:flex items-center space-x-1 border border-theme-interaction/[0.06] bg-theme-card/70 backdrop-blur-md px-3 py-1.5 rounded-full">
              {portfolioData.navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`px-3 py-1.5 text-xs font-medium tracking-wide rounded-full whitespace-nowrap transition-all ${isActive
                      ? "text-theme-accent-strong bg-blue-600/20"
                      : "text-theme-muted hover:text-theme-strong hover:bg-theme-interaction/[0.04]"
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Actions - Unchanged */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              <ThemeToggle compact />
              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full border border-theme-interaction/[0.08] bg-theme-interaction/[0.03] text-theme-secondary hover:text-theme-accent transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 light:hover:bg-blue-700 transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </div>

            {/* Mobile Navbar Controls */}
            <div className="portfolio-mobile-controls flex xl:hidden items-center gap-2 shrink-0">
              <ThemeToggle compact />
              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full border border-theme-interaction/[0.08] bg-theme-interaction/[0.03] text-theme-secondary hover:text-theme-accent"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                className="flex items-center justify-center w-11 h-11 rounded-lg text-theme-subheading border border-theme-interaction/10 bg-theme-interaction/[0.05] hover:bg-theme-interaction/10 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN MOBILE NAVIGATION */}
      <div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={mobileMenuOpen ? true : undefined}
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        style={{
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? "auto" : "none",
        }}
        className={`mobile-menu fixed inset-0 flex xl:hidden flex-col bg-theme-page text-theme-ink ${mobileMenuOpen ? "mobile-menu-open" : ""
          }`}
      >
        {/* Mobile Menu Header */}
        <div className="shrink-0 border-b border-theme-interaction/[0.08]">
          <div className="max-w-2xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
            <BrandMark onClick={closeMenu} />

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="flex items-center justify-center w-11 h-11 rounded-lg border border-theme-interaction/10 bg-theme-interaction/[0.05] text-theme-subheading hover:bg-theme-interaction/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Navigation Area */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <div className="max-w-2xl mx-auto flex flex-col px-6 sm:px-10">

            {/* Navigation Links */}
            <nav
              aria-label="Mobile navigation links"
              className="flex flex-col justify-start pt-2 pb-5"
            >
              {portfolioData.navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex items-center justify-between gap-4 py-3.5 sm:py-4 border-b border-theme-interaction/[0.07] transition-colors duration-200 ${isActive
                      ? "text-theme-accent"
                      : "text-theme-subheading hover:text-theme-accent"
                      }`}
                  >
                    <span className="text-[clamp(1.4rem,4.8vw,2rem)] font-medium tracking-tight">
                      {item.label}
                    </span>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-200 ${isActive
                        ? "text-theme-accent"
                        : "text-theme-quiet group-hover:text-theme-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Mobile Menu Actions */}
            <div className="shrink-0 pb-5 pt-2 sm:pb-8">
              <a
                href={portfolioData.personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2.5 w-full min-h-12 px-4 py-3.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 light:hover:bg-blue-700 active:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>

              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2.5 mt-2 min-h-11 py-3 text-sm font-medium text-theme-muted hover:text-theme-accent transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                Connect on LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-only Animation and Viewport Styles */}
      <style jsx>{`
        .mobile-menu {
          z-index: 1100;
          height: 100vh;
          height: 100dvh;
          padding-top: env(safe-area-inset-top, 0px);
          padding-bottom: env(safe-area-inset-bottom, 0px);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateY(-14px);
          transition:
            opacity 250ms ease,
            transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s linear 300ms;
        }

        .mobile-menu-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateY(0);
          transition:
            opacity 250ms ease,
            transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s;
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-menu {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
