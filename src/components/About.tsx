"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Download,
} from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function About() {
  const { personal } = portfolioData;

  const pillars = [
    {
      icon: GraduationCap,
      title: "Technical Foundation",
      subtitle: "Software Engineering Rigor",
      description:
        "Academic grounding in Computer Software Engineering (4.00/4.00 final SGPA) provides authentic technical literacy—evaluating architectures, APIs, and modern tech stacks with genuine engineering understanding.",
    },
    {
      icon: Briefcase,
      title: "Commercial Acumen",
      subtitle: "International Business Development",
      description:
        "Extensive hands-on execution across B2B prospecting, US market account research, World Bank procurement tenders, and Saudi Vision 2030 giga-project intelligence.",
    },
    {
      icon: Sparkles,
      title: "Strategic Alignment",
      subtitle: "Connecting Gaps with Solutions",
      description:
        "Translating complex organizational pain points into clear technology opportunities—positioning AI automation, custom software, and cloud infrastructure where they deliver measurable impact.",
    },
  ];

  return (
    <section id="about" className="portfolio-section bg-theme-page border-t border-theme-interaction/[0.05]">
      {/* Ambient background aura */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">BACKGROUND & PERSPECTIVE</div>
          <h2 className="section-title">
            A Little About My Journey
          </h2>
          <p className="section-description">
            Connecting technical awareness with commercial insight to discover and nurture enterprise opportunities.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-theme-secondary text-base sm:text-lg leading-relaxed">
            {personal.journeyText.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? "text-theme-strong font-medium text-lg sm:text-xl" : "text-theme-secondary"}
              >
                {paragraph}
              </p>
            ))}

            {/* Pullquote Callout */}
            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-theme-blue-tint/20 to-theme-gradient-end/30 border-l-2 border-blue-500 border-y border-r border-theme-interaction/[0.04]">
              <p className="text-sm sm:text-base text-theme-subheading italic font-normal">
                &ldquo;I believe successful technology adoption begins with understanding business problems and connecting them with the right solutions.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-theme-accent">
                Muhammad Ahsan
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 light:hover:bg-blue-700 transition-all shadow-md shadow-blue-900/20 active:scale-95 group"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-medium text-theme-secondary bg-theme-interaction/[0.04] border border-theme-interaction/[0.08] hover:bg-theme-interaction/[0.08] hover:text-theme-ink transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5 text-theme-muted" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div data-reveal
                  key={pillar.title}




                  className="p-6 rounded-xl bg-theme-card border border-theme-interaction/[0.06] hover:border-blue-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="p-2.5 rounded-lg bg-theme-blue-tint/40 text-theme-accent border border-theme-blue-edge/30 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-theme-ink tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-theme-accent font-medium">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-theme-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
