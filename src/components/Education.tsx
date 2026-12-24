"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
} from "lucide-react";

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="portfolio-section bg-theme-page border-t border-theme-interaction/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[300px] bg-blue-600/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">ACADEMIC FOUNDATION</div>
          <h2 className="section-title">
            Education & Academic Rigor
          </h2>
          <p className="section-description">
            A strong software engineering background providing the analytical and architectural knowledge needed to evaluate modern technology solutions.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main University Card */}
          <div data-reveal




            className="lg:col-span-8 rounded-2xl p-6 sm:p-8 bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all portfolio-card-shadow relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-transparent" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-theme-interaction/[0.06]">
              <div>
                <span className="text-xs font-mono text-theme-accent tracking-wider uppercase">
                  Higher Education
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-theme-ink tracking-tight mt-0.5">
                  {education[0].institution}
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-theme-secondary bg-theme-interaction/[0.03] border border-theme-interaction/[0.06] self-start sm:self-auto">
                <Calendar className="w-3.5 h-3.5 text-theme-accent" />
                <span>{education[0].duration}</span>
              </div>
            </div>

            <h4 className="text-base sm:text-lg font-semibold text-theme-strong mb-4">
              {education[0].degree}
            </h4>

            {/* Achievement Badge */}
            <div className="p-4 rounded-xl bg-theme-blue-tint/20 border border-theme-blue-edge/30 flex items-start gap-3 mb-6">
              <Award className="w-5 h-5 text-theme-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-theme-accent-strong block mb-0.5">
                  Academic Achievement
                </span>
                <p className="text-xs sm:text-sm text-theme-accent-pale font-medium">
                  {education[0].achievement}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              {education[0].highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-theme-secondary">
                  <CheckCircle2 className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Intermediate College Card */}
          <div data-reveal




            className="lg:col-span-4 rounded-2xl p-6 sm:p-8 bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all portfolio-card-shadow flex flex-col justify-between"
          >
            <div>
              <div className="mb-6 pb-4 border-b border-theme-interaction/[0.06]">
                <span className="text-xs font-mono text-theme-muted tracking-wider uppercase">
                  College Education
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-theme-ink tracking-tight mt-0.5">
                  {education[1].institution}
                </h3>
              </div>

              <h4 className="text-sm sm:text-base font-semibold text-theme-subheading mb-3">
                {education[1].degree}
              </h4>

              <p className="text-sm text-theme-secondary leading-relaxed mb-6">
                {education[1].achievement}
              </p>

              <div className="space-y-2.5">
                {education[1].highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-theme-secondary">
                    <BookOpen className="w-3.5 h-3.5 text-theme-accent shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-theme-interaction/[0.05] text-[11px] text-theme-muted font-mono">
              Pre-Engineering Discipline
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
