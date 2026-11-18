"use client";

import React from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import {
  Sparkles,
  ExternalLink,
  CheckCircle2,
  FileCheck2,
  Layers,
  ArrowUpRight,
  Bot,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const { featuredProject } = portfolioData;

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-[#080b12] border-t border-white/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] bg-blue-600/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>FEATURED INITIATIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Featured Project Showcase
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Selected product initiative demonstrating requirements engineering, project planning, and technological execution.
          </p>
        </div>

        {/* Featured Project Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-[#0c101a] border border-white/[0.08] shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Top Border Highlight */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Project Identity & Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Brand & Category Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 p-2 flex items-center justify-center shrink-0">
                      <Image
                        src={featuredProject.logo}
                        alt="Promptly Bot official brand logo"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {featuredProject.name}
                      </h3>
                      <p className="text-xs text-blue-400 font-medium">
                        {featuredProject.category}
                      </p>
                    </div>
                  </div>

                  <a
                    href={featuredProject.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-md shadow-blue-900/30 active:scale-95 group"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Tagline */}
                <p className="text-lg sm:text-xl font-semibold text-slate-100 tracking-tight mb-4">
                  &ldquo;{featuredProject.tagline}&rdquo;
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  {featuredProject.description}
                </p>

                {/* ACCURATE PROFESSIONAL CONTRIBUTION (Master Prompt Mandate) */}
                <div className="p-4 sm:p-5 rounded-xl bg-blue-950/25 border border-blue-800/40 mb-8">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-blue-300">
                    <FileCheck2 className="w-4 h-4 text-blue-400" />
                    <span>My Role & Actual Contribution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                    {featuredProject.actualContribution}
                  </p>
                  <p className="mt-2 text-[11px] text-blue-300/80 italic">
                    Accurately positioned: Bridging customer discovery, business workflow specifications, product scoping, and technical execution management.
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-blue-400" />
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md text-xs font-medium text-slate-200 bg-white/[0.04] border border-white/[0.07]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Platform Architecture & Core Features */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-black/40 border border-white/[0.06] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Core Platform Capabilities
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    SaaS Engine
                  </span>
                </div>

                <ul className="space-y-3">
                  {featuredProject.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Quick Link */}
              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Customer Engagement Automation
                </span>
                <a
                  href={featuredProject.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>promptlybot.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
