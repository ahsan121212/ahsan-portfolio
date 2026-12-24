"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  HeartPulse,
  Landmark,
  Plane,
  Building2,
  Cpu,
  Truck,
  ShoppingBag,
  GraduationCap,
  Network,
  Globe,
} from "lucide-react";

export default function Industries() {
  const { industries } = portfolioData;

  const iconMap: Record<string, React.ElementType> = {
    HeartPulse,
    Landmark,
    Plane,
    Building2,
    Cpu,
    Truck,
    ShoppingBag,
    GraduationCap,
    Network,
  };

  return (
    <section id="industries" className="portfolio-section bg-theme-page border-t border-theme-interaction/[0.05]">
      {/* Background ambient subtle glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[400px] bg-blue-600/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="portfolio-container">
        {/* Section Header */}
        <div className="section-heading">
          <div className="section-kicker">GLOBAL MARKET DOMAINS</div>
          <h2 className="section-title">
            Industries I&apos;ve Explored
          </h2>
          <p className="section-description">
            Throughout my professional journey, I&apos;ve explored business opportunities across different industries and international markets.
          </p>
        </div>

        {/* 9 Industries Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.iconName] || Globe;
            return (
              <div data-reveal
                key={industry.id}




                className="relative rounded-2xl p-6 bg-theme-card border border-theme-interaction/10 hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group portfolio-card-shadow"
              >
                {/* Subtle Card Accent Gradient */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${industry.gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
                />

                <div className="relative">
                  {/* Top Bar: Icon and Index Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-theme-interaction/[0.03] text-theme-accent border border-theme-interaction/[0.08] group-hover:bg-blue-600/10 group-hover:border-blue-500/30 group-hover:scale-105 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Industry Name */}
                  <h3 className="text-lg font-bold text-theme-ink tracking-tight group-hover:text-theme-accent-strong transition-colors">
                    {industry.name}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-2 text-sm sm:text-base text-theme-secondary leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>

                {/* Market Exposure Badge */}
                <div className="relative mt-6 pt-4 border-t border-theme-interaction/[0.06] flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                  <span className="text-xs font-medium text-theme-secondary">
                    {industry.marketExposure}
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
