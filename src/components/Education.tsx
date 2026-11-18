"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="relative py-24 sm:py-32 bg-[#06080d] border-t border-white/[0.05]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[300px] bg-blue-600/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Education & Academic Rigor
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            A strong software engineering background providing the analytical and architectural knowledge needed to evaluate modern technology solutions.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main University Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 rounded-2xl p-6 sm:p-8 bg-[#0c101a] border border-white/[0.07] hover:border-blue-500/30 transition-all shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-transparent" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/[0.06]">
              <div>
                <span className="text-xs font-mono text-blue-400 tracking-wider uppercase">
                  Higher Education
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                  {education[0].institution}
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-300 bg-white/[0.03] border border-white/[0.06] self-start sm:self-auto">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>{education[0].duration}</span>
              </div>
            </div>

            <h4 className="text-base sm:text-lg font-semibold text-slate-100 mb-4">
              {education[0].degree}
            </h4>

            {/* Achievement Badge */}
            <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-800/30 flex items-start gap-3 mb-6">
              <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-300 block mb-0.5">
                  Academic Achievement
                </span>
                <p className="text-xs sm:text-sm text-blue-100 font-medium">
                  {education[0].achievement}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              {education[0].highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Intermediate College Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-4 rounded-2xl p-6 sm:p-8 bg-[#0c101a] border border-white/[0.07] hover:border-blue-500/30 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="mb-6 pb-4 border-b border-white/[0.06]">
                <span className="text-xs font-mono text-slate-400 tracking-wider uppercase">
                  College Education
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
                  {education[1].institution}
                </h3>
              </div>

              <h4 className="text-sm sm:text-base font-semibold text-slate-200 mb-3">
                {education[1].degree}
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                {education[1].achievement}
              </p>

              <div className="space-y-2.5">
                {education[1].highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <BookOpen className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.05] text-[11px] text-slate-400 font-mono">
              Pre-Engineering Discipline
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
