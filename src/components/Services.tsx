"use client";

import React, { useState } from "react";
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
import { motion } from "framer-motion";

export default function Services() {
  const { services } = portfolioData;
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const categoryIcons: Record<string, React.ElementType> = {
    Code2: Code2,
    Sparkles: Sparkles,
    Glasses: Glasses,
    Cloud: Cloud,
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#080b12] border-t border-white/[0.05]">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>SERVICES & TECHNOLOGY EXPOSURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Exploring Technology. Identifying Opportunities.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            My professional experience includes prospecting, lead generation, and identifying business opportunities across a range of technology services and emerging digital solutions.
          </p>
        </div>

        {/* Essential Context Callout (Per Master Requirement) */}
        <div className="mb-14 p-4 sm:p-5 rounded-xl bg-blue-950/20 border border-blue-800/30 flex items-start gap-3.5 max-w-4xl">
          <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-blue-200/90 leading-relaxed">
            <span className="font-semibold text-blue-300">Role & Positioning Note:</span>{" "}
            These technology areas represent domains where I conduct in-depth B2B prospecting, opportunity discovery, stakeholder qualification, and solution positioning—connecting client challenges with the right engineering teams and technological capabilities.
          </div>
        </div>

        {/* 4 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((category, index) => {
            const Icon = categoryIcons[category.iconName] || Layers;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl p-6 sm:p-8 bg-[#0c101a] border border-white/[0.07] hover:border-blue-500/30 transition-all flex flex-col justify-between group shadow-xl shadow-black/40"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-2.5 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-800/30 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {category.category}
                      </h3>
                      <span className="text-[11px] text-blue-400/90 font-mono">
                        Domain Category 0{index + 1}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Sub-items / Service Offerings */}
                  <div className="space-y-4">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors"
                      >
                        <h4 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {item.name}
                        </h4>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed pl-3.5">
                          {item.description}
                        </p>

                        {/* Interactive Tech Tags */}
                        <div className="mt-3 flex flex-wrap gap-1.5 pl-3.5">
                          {item.tags.map((tag) => {
                            const isSelected = selectedTag === tag;
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => setSelectedTag(isSelected ? null : tag)}
                                className={`text-[10px] font-medium px-2 py-0.5 rounded transition-all cursor-pointer ${
                                  isSelected
                                    ? "bg-blue-600 text-white border border-blue-400"
                                    : "bg-white/[0.03] text-slate-400 hover:text-slate-200 border border-white/[0.06] hover:border-white/[0.12]"
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-blue-400" />
                    B2B Prospecting & Solution Scoping
                  </span>
                  <span className="font-mono text-blue-400/80">Opportunity Ready</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
