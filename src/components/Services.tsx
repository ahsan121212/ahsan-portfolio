"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Code2,
  Sparkles,
  Glasses,
  Cloud,
  Layers,
  Info,
  Check,
} from "lucide-react";

export default function Services() {
  const { services } = portfolioData;
  

  const categoryIcons: Record<string, React.ElementType> = {
    Code2: Code2,
    Sparkles: Sparkles,
    Glasses: Glasses,
    Cloud: Cloud,
  };

  return (
    <section id="services" className="portfolio-section bg-theme-section border-t border-theme-interaction/[0.05]">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">SERVICES & TECHNOLOGY EXPOSURE</div>
          <h2 className="section-title">
            Exploring Technology. Identifying Opportunities.
          </h2>
          <p className="section-description">
            My professional experience includes prospecting, lead generation, and identifying business opportunities across a range of technology services and emerging digital solutions.
          </p>
        </div>

        {/* Essential Context Callout (Per Master Requirement) */}
        <div className="mb-14 p-4 sm:p-5 rounded-xl bg-theme-blue-tint/20 border border-theme-blue-edge/30 flex items-start gap-3.5 max-w-4xl">
          <Info className="w-5 h-5 text-theme-accent shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-theme-accent-soft/90 leading-relaxed">
            <span className="font-semibold text-theme-accent-strong">Role & Positioning Note:</span>{" "}
            These technology areas represent domains where I conduct in-depth B2B prospecting, opportunity discovery, stakeholder qualification, and solution positioning—connecting client challenges with the right engineering teams and technological capabilities.
          </div>
        </div>

        {/* 4 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((category, index) => {
            const Icon = categoryIcons[category.iconName] || Layers;
            return (
              <div data-reveal
                key={category.category}




                className="rounded-2xl p-6 sm:p-8 bg-theme-card border border-theme-interaction/10 hover:border-blue-500/30 transition-all flex flex-col justify-between group portfolio-card-shadow"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-2.5 rounded-lg bg-theme-blue-tint/40 text-theme-accent border border-theme-blue-edge/30 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-theme-ink tracking-tight">
                        {category.category}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-theme-secondary leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Sub-items / Service Offerings */}
                  <div className="space-y-4">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="p-4 rounded-xl bg-theme-interaction/[0.02] border border-theme-interaction/[0.05] hover:bg-theme-interaction/[0.04] transition-colors"
                      >
                        <h4 className="text-sm font-semibold text-theme-ink tracking-tight flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm text-theme-secondary leading-relaxed pl-3.5">
                          {item.description}
                        </p>

                        {/* Technology Tags */}
                        <div className="mt-3 flex flex-wrap gap-1.5 pl-3.5">
                          {item.tags.map((tag) => (
                            <span key={tag} className="skill-tag">{tag}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-theme-interaction/[0.05] flex items-center justify-between text-[11px] text-theme-muted">
                  <span className="flex items-center gap-1.5 text-theme-secondary">
                    <Check className="w-3.5 h-3.5 text-theme-accent" />
                    B2B Prospecting & Solution Scoping
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
