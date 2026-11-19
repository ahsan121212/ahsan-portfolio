"use client";

import React from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import {
  Briefcase,
  ExternalLink,
  Calendar,
  Globe2,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-[#080b12] border-t border-white/[0.05]">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-600/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
            <span>CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Professional Experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            A track record of identifying high-value opportunities, navigating international markets, and coordinating technology solutions.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-white/[0.08] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-14">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node Indicator */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-6 flex items-center justify-center">
                <span className="relative flex h-4 w-4">
                  {index === 0 && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60"></span>
                  )}
                  <span className={`relative inline-flex rounded-full h-4 w-4 ${
                    index === 0 ? "bg-blue-500" : "bg-slate-700 group-hover:bg-blue-500"
                  } border-2 border-[#080b12] transition-colors`} />
                </span>
              </div>

              {/* Company Card Container */}
              <div className="rounded-2xl p-6 sm:p-8 bg-[#0c101a] border border-white/[0.07] hover:border-blue-500/30 transition-all duration-300 shadow-xl shadow-black/40">
                {/* Header: Logo, Company Name, Duration, Website Link */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
                  <div className="flex items-center gap-4">
                    {/* Official Company Logo Container */}
                    <div className="relative w-14 h-14 rounded-xl bg-white/[0.03] border border-white/[0.08] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} official logo`}
                        width={48}
                        height={48}
                        className="object-contain max-h-10 max-w-10 filter brightness-110"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {exp.company}
                        </h3>
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit official website of ${exp.company}`}
                          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-400 transition-colors py-0.5 px-2 rounded-md bg-white/[0.02] border border-white/[0.05]"
                        >
                          <span>Official Website</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-sm font-semibold text-blue-400 mt-0.5">
                        {exp.designation}
                      </p>
                    </div>
                  </div>

                  {/* Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-300 bg-white/[0.03] border border-white/[0.06]">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>{exp.duration}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-300 bg-blue-950/30 border border-blue-900/40">
                      <Globe2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>{exp.marketFocus}</span>
                    </span>
                  </div>
                </div>

                {/* Career Progression Notice (for internal promotions like Narsun Studios) */}
                {exp.earlierRoles && exp.earlierRoles.length > 0 && (
                  <div className="mt-4 p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div className="text-xs text-slate-300">
                      <span className="text-emerald-400 font-semibold">Career Progression:</span>{" "}
                      Previously promoted from{" "}
                      <span className="text-white font-medium">
                        {exp.earlierRoles[0].title}
                      </span>{" "}
                      ({exp.earlierRoles[0].duration}) within the same organization.
                    </div>
                  </div>
                )}

                {/* Context Notice (e.g. World Bank bidding clarification for Bitlogix) */}
                {/* {exp.contextNotice && (
                  <div className="mt-4 p-3.5 rounded-lg bg-blue-950/20 border border-blue-800/30 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-200/90 leading-relaxed">
                      <span className="font-semibold text-blue-300">Operational Context:</span>{" "}
                      {exp.contextNotice}
                    </p>
                  </div>
                )} */}

                {/* Role Description */}
                <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Key Responsibilities & Scope
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skill Tags */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-300 bg-white/[0.03] border border-white/[0.06]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
