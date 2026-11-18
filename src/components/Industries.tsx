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
  Compass,
} from "lucide-react";
import { motion } from "framer-motion";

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
    <section id="industries" className="relative py-24 sm:py-32 bg-[#06080d] border-t border-white/[0.05]">
      {/* Background ambient subtle glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[400px] bg-blue-600/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>GLOBAL MARKET DOMAINS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Industries I&apos;ve Explored
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Throughout my professional journey, I&apos;ve explored business opportunities across different industries and international markets.
          </p>
        </div>

        {/* 9 Industries Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.iconName] || Globe;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="relative rounded-2xl p-6 bg-[#0c101a] border border-white/[0.07] hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/30"
              >
                {/* Subtle Card Accent Gradient */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${industry.gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
                />

                <div className="relative">
                  {/* Top Bar: Icon and Index Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-white/[0.03] text-blue-400 border border-white/[0.08] group-hover:bg-blue-600/10 group-hover:border-blue-500/30 group-hover:scale-105 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Industry Name */}
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                    {industry.name}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>

                {/* Market Exposure Badge */}
                <div className="relative mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="text-[11px] font-medium text-slate-300">
                    {industry.marketExposure}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
