"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, Mail, Phone } from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function Footer() {
  const { personal, navigation } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[#05070a] border-t border-white/[0.08] text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06] items-start">
          {/* Brand & Editorial Tagline */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white focus:outline-none"
            >
              <span>AHsan</span>
              <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
            </Link>

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Building connections between business opportunities and technological innovation.
            </p>

            <div className="pt-2 text-xs text-slate-400">
              Personal professional portfolio of{" "}
              <span className="text-slate-200 font-medium">{personal.name}</span>
              . Hosted at{" "}
              <a
                href={personal.website}
                className="text-blue-400 hover:underline"
              >
                ahsan.theuntolds.dev
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Back-to-Top */}
          <div className="md:col-span-3 flex flex-col justify-between h-full space-y-6 md:space-y-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
                Professional Channels
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${personal.contact.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>

                <a
                  href={`tel:${personal.contact.phoneRaw}`}
                  aria-label="Call Telephone"
                  className="p-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Muhammad Ahsan Arshad. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            theuntolds.dev × Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
