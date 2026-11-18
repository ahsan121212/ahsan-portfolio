"use client";

import React from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { ArrowRight, Download, Mail, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Subtle ambient lighting - restrained editorial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-12 right-10 w-[300px] h-[300px] bg-cyan-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle hairline background grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_35%,#000_70%,transparent_100%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT SIDE: Editorial Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Status Indicator & Label */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-blue-300 bg-blue-950/40 border border-blue-800/40 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                HELLO, I&apos;M
              </span>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-slate-300 bg-white/[0.03] border border-white/[0.06]">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>{personal.statusIndicator}</span>
              </div>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-3">
              {personal.name}
            </h1>

            {/* Positioning Pill */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-blue-400/90 tracking-wide mb-5">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>{personal.positioning}</span>
            </div>

            {/* Primary Headline */}
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-200 tracking-tight leading-snug mb-6 max-w-2xl">
              {personal.headline}
            </h2>

            {/* Introduction */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mb-8 font-normal">
              {personal.introShort}
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 active:scale-95 group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personal.cvFile}
                download="Muhammad-Ahsan-Business-Development-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium text-slate-200 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:text-white hover:border-white/[0.15] transition-all active:scale-95"
              >
                <Download className="w-4 h-4 text-slate-400" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors ml-1 group"
              >
                <Mail className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            {/* Target Audience Trust Badges */}
            <div className="mt-12 pt-8 border-t border-white/[0.06]">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                Value proposition tailored for
              </p>
              <div className="flex flex-wrap gap-2">
                {personal.targetAudiences.map((audience) => (
                  <span
                    key={audience}
                    className="inline-block px-3 py-1 rounded-md text-xs font-normal text-slate-300 bg-white/[0.02] border border-white/[0.05]"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Preserved Original Professional Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-[400px]">
              {/* Refined Frame Background Accents */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-b from-blue-500/20 via-blue-500/5 to-transparent blur-xl opacity-60" />

              {/* Portrait Outer Card */}
              <div className="relative rounded-2xl p-2 bg-[#0c101a] border border-white/[0.08] shadow-2xl shadow-black/80 overflow-hidden group">
                {/* Image Container with precise aspect ratio */}
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#07090f]">
                  <Image
                    src={personal.profileImage}
                    alt="Muhammad Ahsan Arshad - Business Development & Technology"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 400px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />

                  {/* Refined subtle bottom shadow vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06080d]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Elegant bottom label */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#0c101a]/85 backdrop-blur-md border border-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-white tracking-wide">
                          Muhammad Ahsan Arshad
                        </p>
                        <p className="text-[11px] text-blue-400 font-medium">
                          BD × Technology × AI
                        </p>
                      </div>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                        Lahore, PK
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
