"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Download,
  Compass,
} from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import { motion } from "framer-motion";

export default function About() {
  const { personal } = portfolioData;

  const pillars = [
    {
      icon: GraduationCap,
      title: "Technical Foundation",
      subtitle: "Software Engineering Rigor",
      description:
        "Academic grounding in Computer Software Engineering (4.00/4.00 final SGPA) provides authentic technical literacy—evaluating architectures, APIs, and modern tech stacks with genuine engineering understanding.",
    },
    {
      icon: Briefcase,
      title: "Commercial Acumen",
      subtitle: "International Business Development",
      description:
        "Extensive hands-on execution across B2B prospecting, US market account research, World Bank procurement tenders, and Saudi Vision 2030 giga-project intelligence.",
    },
    {
      icon: Sparkles,
      title: "Strategic Alignment",
      subtitle: "Connecting Gaps with Solutions",
      description:
        "Translating complex organizational pain points into clear technology opportunities—positioning AI automation, custom software, and cloud infrastructure where they deliver measurable impact.",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#06080d] border-t border-white/[0.05]">
      {/* Ambient background aura */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/30 border border-blue-800/30 mb-4">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>BACKGROUND & PERSPECTIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            A Little About My Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Connecting technical awareness with commercial insight to discover and nurture enterprise opportunities.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed">
            {personal.journeyText.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? "text-slate-100 font-medium text-lg sm:text-xl" : "text-slate-300"}
              >
                {paragraph}
              </p>
            ))}

            {/* Pullquote Callout */}
            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-blue-950/20 to-slate-900/30 border-l-2 border-blue-500 border-y border-r border-white/[0.04]">
              <p className="text-sm sm:text-base text-slate-200 italic font-normal">
                &ldquo;I believe successful technology adoption begins with understanding business problems and connecting them with the right solutions.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
                — Muhammad Ahsan Arshad
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-md shadow-blue-900/20 active:scale-95 group"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-xl bg-[#0c101a] border border-white/[0.06] hover:border-blue-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="p-2.5 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-800/30 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-blue-400 font-medium">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
