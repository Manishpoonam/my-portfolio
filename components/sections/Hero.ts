"use client";

import { siteConfig } from "@/config/data";
import FadeUp from "../animations/FadeUp";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-grid pt-20">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container z-10 flex flex-col items-center text-center px-4">
        <FadeUp>
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium backdrop-blur-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Open to new opportunities
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6">
            Hi, I'm {siteConfig.name.split(" ")[0]} <br />
            <span className="text-white">Software Engineer</span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="max-w-2xl text-lg text-neutral-400 mb-10 leading-relaxed">
            {siteConfig.summary}
          </p>
        </FadeUp>

        <FadeUp delay={0.3} className="flex flex-col sm:flex-row gap-4">
          <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition-all hover:scale-105">
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="group inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-8 py-3 text-sm font-medium text-white transition-all hover:bg-white/5 hover:scale-105">
            Download Resume
            <Download className="ml-2 h-4 w-4 text-neutral-400" />
          </button>
        </FadeUp>
      </div>
    </section>
  );
}