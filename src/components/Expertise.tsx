"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  TrendingUp,
  Cpu,
  Target,
  Search,
  Users,
  Mail,
  CheckCircle,
  Handshake,
  MessageSquare,
  FileSpreadsheet,
  Binary,
  Bot,
  Cloud,
  Terminal,
  RefreshCw,
  Code,
  Glasses,
  Lightbulb,
} from "lucide-react";

export default function Expertise() {
  const { expertise } = portfolioData;

  // Icon mapping for business development skills
  const bdIcons: Record<string, React.ElementType> = {
    "B2B Lead Generation": Target,
    "Market Research": Search,
    "Account Research": Search,
    "International Prospecting": TrendingUp,
    "LinkedIn Sales Navigator": Users,
    "Cold Email Outreach": Mail,
    "Prospect Qualification": CheckCircle,
    "Partner Coordination": Handshake,
    "Client Engagement": Users,
    "Business Communication": MessageSquare,
    "Opportunity Identification": Lightbulb,
    "Relationship Management": Handshake,
    "Documentation and Reporting": FileSpreadsheet,
  };

  // Icon mapping for technology innovation skills
  const techIcons: Record<string, React.ElementType> = {
    "Artificial Intelligence": Bot,
    "AI Solutions": Binary,
    "Cloud Computing": Cloud,
    "DevOps Concepts": Terminal,
    "Digital Transformation": RefreshCw,
    "Software Development Concepts": Code,
    "Emerging Technologies": Glasses,
    "Technology Consulting": Cpu,
    "Digital Innovation": Lightbulb,
  };

  return (
    <section id="expertise" className="portfolio-section bg-theme-page border-t border-theme-interaction/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/[0.025] rounded-full blur-[150px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">CORE COMPETENCIES</div>
          <h2 className="section-title">
            What I Bring to the Table
          </h2>
          <p className="section-description">
            A dual specialization spanning market-tested commercial prospecting and authentic technological comprehension.
          </p>
        </div>

        {/* Dual Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* CATEGORY 1: BUSINESS DEVELOPMENT */}
          <div data-reveal




            className="rounded-2xl p-6 sm:p-8 bg-theme-panel border border-theme-interaction/10 portfolio-card-shadow relative overflow-hidden"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-transparent" />

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-theme-interaction/[0.06]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-theme-blue-tint/50 text-theme-accent border border-theme-blue-edge/40">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-theme-ink tracking-tight">
                    Business Development
                  </h3>
                  <p className="text-xs text-theme-accent font-medium">
                    Prospecting, Outreach & Opportunity Pipeline
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
              {expertise.businessDevelopment.map((item) => {
                const Icon = bdIcons[item.name] || Target;
                return (
                  <div
                    key={item.name}
                    className="p-3.5 rounded-xl bg-theme-interaction/[0.02] border border-theme-interaction/[0.04] hover:border-blue-500/30 hover:bg-theme-blue-tint/10 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-theme-accent group-hover:scale-110 transition-transform shrink-0" />
                      <span className="text-sm font-semibold text-theme-strong tracking-tight">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-sm text-theme-secondary leading-relaxed pl-6.5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CATEGORY 2: TECHNOLOGY & DIGITAL INNOVATION */}
          <div data-reveal




            className="rounded-2xl p-6 sm:p-8 bg-theme-panel border border-theme-interaction/10 portfolio-card-shadow relative overflow-hidden"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-transparent" />

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-theme-interaction/[0.06]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-theme-cyan-tint/40 text-theme-cyan-ink border border-theme-cyan-edge/40">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-theme-ink tracking-tight">
                    Technology & Digital Innovation
                  </h3>
                  <p className="text-xs text-theme-cyan-ink font-medium">
                    AI, Cloud, Systems Architecture & Innovation
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
              {expertise.technologyInnovation.map((item) => {
                const Icon = techIcons[item.name] || Cpu;
                return (
                  <div
                    key={item.name}
                    className="p-3.5 rounded-xl bg-theme-interaction/[0.02] border border-theme-interaction/[0.04] hover:border-cyan-500/30 hover:bg-theme-cyan-tint/10 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-theme-cyan-ink group-hover:scale-110 transition-transform shrink-0" />
                      <span className="text-sm font-semibold text-theme-strong tracking-tight">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-sm text-theme-secondary leading-relaxed pl-6.5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
