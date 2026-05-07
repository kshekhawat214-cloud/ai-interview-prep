"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Bot, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient Orbs */}
      <div className="ambient-glow bg-[#00f0ff] w-[600px] h-[600px] top-[-200px] right-[-200px] opacity-30" />
      <div className="ambient-glow bg-[#b026ff] w-[500px] h-[500px] bottom-[-200px] left-[-200px] opacity-30" />
      <div className="ambient-glow bg-[#4b0082] w-[400px] h-[400px] top-[40%] left-[40%] opacity-20" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center glassmorphism px-6 py-4">
          <div className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-[#00f0ff]" />
            <span className="text-xl font-bold tracking-wider">A.I. INTERVIEW</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login" className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
              Login
            </Link>
            <Link href="/register" className="px-6 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
          <span className="text-sm font-medium tracking-wide text-gray-300">The Future of Recruitment is Here</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-tight"
        >
          Master Your Next <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00f0ff] via-[#b026ff] to-[#00ffff]">
            Interview
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-400 max-w-2xl mb-12"
        >
          An elite AI-powered recruitment ecosystem. Train with personalized adaptive questioning, real-time voice analysis, and actionable ATS scoring to land your dream job.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/register" className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden flex items-center justify-center gap-2 transition-transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/20 to-[#b026ff]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            Start Preparing Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mt-32 w-full"
        >
          {[
            { icon: <Bot className="w-8 h-8 text-[#00f0ff]" />, title: "AI Mock Interviews", desc: "Simulate real HR, technical, and behavioral rounds with an intelligent agent." },
            { icon: <Zap className="w-8 h-8 text-[#b026ff]" />, title: "Real-time Evaluation", desc: "Get instant feedback on your tone, pacing, filler words, and technical accuracy." },
            { icon: <Target className="w-8 h-8 text-[#00ffff]" />, title: "Adaptive Roadmap", desc: "A personalized preparation plan based on your resume and initial assessments." },
          ].map((feature, i) => (
            <div key={i} className="glassmorphism p-8 text-left group hover:bg-white/10 transition-colors">
              <div className="mb-6 p-4 rounded-2xl bg-white/5 inline-block border border-white/5 group-hover:border-white/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
