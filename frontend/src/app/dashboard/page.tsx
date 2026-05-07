"use client";

import { motion } from "framer-motion";
import { TrendingUp, Award, Clock, Activity, PlayCircle } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { label: "Overall Score", value: "84%", trend: "+5%", icon: Award, color: "text-[#00f0ff]" },
    { label: "Interviews Completed", value: "12", trend: "+2", icon: Activity, color: "text-[#b026ff]" },
    { label: "Hours Practiced", value: "24.5", trend: "+3.2h", icon: Clock, color: "text-[#00ffff]" },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glassmorphism p-6 flex flex-col gap-4 relative overflow-hidden group"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-current opacity-5 rounded-bl-full ${stat.color}`} />
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Panels */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Next Action Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glassmorphism p-8 border border-[#00f0ff]/20 hover:border-[#00f0ff]/50 transition-colors cursor-pointer group"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Next Recommended Action</h2>
            <PlayCircle className="w-8 h-8 text-[#00f0ff] group-hover:scale-110 transition-transform" />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">System Design Mock Interview</h3>
            <p className="text-gray-400">Based on your recent resume upload, we recommend practicing System Design principles for scalable microservices.</p>
            <div className="pt-4 flex gap-3">
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">Difficulty: Hard</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">Est. 45 mins</span>
            </div>
          </div>
        </motion.div>

        {/* Recent Performance Chart (Placeholder) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glassmorphism p-8"
        >
          <h2 className="text-xl font-bold mb-6">Performance Trajectory</h2>
          <div className="h-48 w-full flex items-end justify-between gap-2 pt-8 border-b border-white/10">
            {[40, 45, 60, 55, 70, 68, 84].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                className="w-full bg-gradient-to-t from-[#b026ff]/50 to-[#00f0ff]/80 rounded-t-sm"
              />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-gray-500 uppercase">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
