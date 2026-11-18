"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Layers,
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
import { motion } from "framer-motion";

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
    <section id="expertise" className="relative py-24 sm:py-32 bg-[#06080d] border-t border-white/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/[0.025] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            What I Bring to the Table
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            A dual specialization spanning market-tested commercial prospecting and authentic technological comprehension.
          </p>
        </div>

        {/* Dual Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* CATEGORY 1: BUSINESS DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-6 sm:p-8 bg-[#0a0e18] border border-white/[0.07] shadow-xl relative overflow-hidden"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-transparent" />

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-blue-950/50 text-blue-400 border border-blue-800/40">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Business Development
                  </h3>
                  <p className="text-xs text-blue-400 font-medium">
                    Prospecting, Outreach & Opportunity Pipeline
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.03] text-slate-300 border border-white/[0.06]">
                13 Capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {expertise.businessDevelopment.map((item) => {
                const Icon = bdIcons[item.name] || Target;
                return (
                  <div
                    key={item.name}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-blue-500/30 hover:bg-blue-950/10 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform shrink-0" />
                      <span className="text-xs font-semibold text-slate-100 tracking-tight">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed pl-6.5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* CATEGORY 2: TECHNOLOGY & DIGITAL INNOVATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl p-6 sm:p-8 bg-[#0a0e18] border border-white/[0.07] shadow-xl relative overflow-hidden"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-transparent" />

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-950/40 text-cyan-400 border border-cyan-800/40">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Technology & Digital Innovation
                  </h3>
                  <p className="text-xs text-cyan-400 font-medium">
                    AI, Cloud, Systems Architecture & Innovation
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.03] text-slate-300 border border-white/[0.06]">
                9 Capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {expertise.technologyInnovation.map((item) => {
                const Icon = techIcons[item.name] || Cpu;
                return (
                  <div
                    key={item.name}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-cyan-500/30 hover:bg-cyan-950/10 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
                      <span className="text-xs font-semibold text-slate-100 tracking-tight">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed pl-6.5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
