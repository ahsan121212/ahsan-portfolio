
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

    window.addEventListener("scroll", handleScroll, { passive: true });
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
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 ${
          isScrolled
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
              <span className="font-semibold text-slate-100">AHsan</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-1 border border-white/[0.06] bg-[#0c101a]/70 backdrop-blur-md px-3 py-1.5 rounded-full">
              {portfolioData.navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`px-3 py-1.5 text-xs font-medium tracking-wide rounded-full whitespace-nowrap transition-all ${
                      isActive
                        ? "text-blue-300 bg-blue-600/20"
                        : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Actions */}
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
                className="p-2.5 rounded-lg text-slate-300 hover:text-white border border-white/[0.1] bg-white/[0.05]"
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

      {/* Compact Dropdown Menu */}
      {mobileMenuOpen && (
        <>
          {/* Outside click area */}
          <div
            onClick={closeMenu}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9998,
              background: "transparent",
            }}
          />

          <div
            id="mobile-navigation"
            style={{
              position: "fixed",
              top: "76px",
              right: "20px",
              width: "min(320px, calc(100vw - 32px))",
              zIndex: 9999,
              display: "block",
              visibility: "visible",
              opacity: 1,
              backgroundColor: "#0b101b",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "16px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
              padding: "14px",
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
            }}
          >
            <p
              style={{
                color: "#64748b",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "2px",
                padding: "5px 10px 12px",
              }}
            >
              NAVIGATION
            </p>

            <nav style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {portfolioData.navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 11px",
                      borderRadius: "9px",
                      backgroundColor: isActive
                        ? "rgba(59,130,246,0.13)"
                        : "transparent",
                      color: isActive ? "#93c5fd" : "#cbd5e1",
                      fontSize: "13px",
                      fontWeight: 500,
                      textDecoration: "none",
                      transition: "background 150ms ease",
                    }}
                  >
                    {item.label}
                    <ArrowUpRight size={15} color="#64748b" />
                  </a>
                );
              })}
            </nav>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "9px",
                marginTop: "12px",
                paddingTop: "13px",
                borderTop: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              <a
                href={portfolioData.personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                onClick={closeMenu}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "11px",
                  borderRadius: "9px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontSize: "12px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <Download size={15} />
                Download CV
              </a>

              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "11px",
                  borderRadius: "9px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#cbd5e1",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
