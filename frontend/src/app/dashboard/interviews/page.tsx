"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Code, Users, Briefcase, ChevronRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function InterviewsPage() {
  const router = useRouter();
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/interview/sessions");
      const data = await res.json();
      setSessions(data.sessions || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const createSession = async (type: string) => {
    setCreating(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/interview/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `${type} Mock Interview`, type })
      });
      const data = await res.json();
      if (data.session_id) {
        router.push(`/dashboard/interviews/${data.session_id}`);
      }
    } catch (e) {
      console.error(e);
      setCreating(false);
    }
  };

  const interviewTypes = [
    { type: "Technical", icon: Code, color: "text-[#00f0ff]", desc: "System Design, Algorithms, and Core Engineering concepts." },
    { type: "HR", icon: Users, color: "text-[#b026ff]", desc: "Cultural fit, communication, and basic professional background." },
    { type: "Behavioral", icon: Briefcase, color: "text-[#00ffff]", desc: "STAR method scenarios, leadership, and conflict resolution." }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff]">
            Mock Interviews
          </h2>
          <p className="text-gray-400">Practice with specialized AI personas in real-time.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {interviewTypes.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => !creating && createSession(item.type)}
            className={`glassmorphism p-6 cursor-pointer group hover:border-${item.color.split("-")[1]}/50 transition-all relative overflow-hidden`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-current opacity-5 rounded-bl-full ${item.color}`} />
            <item.icon className={`w-10 h-10 mb-4 ${item.color} group-hover:scale-110 transition-transform`} />
            <h3 className="text-xl font-bold mb-2">{item.type} Interview</h3>
            <p className="text-sm text-gray-400 mb-6">{item.desc}</p>
            <div className="flex items-center text-sm font-medium text-white/70 group-hover:text-white">
              Start Session <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glassmorphism p-8 border border-white/5 mt-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#b026ff]"/> Recent Sessions
        </h3>
        {loading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-8 h-8 animate-spin text-[#00f0ff]" /></div>
        ) : sessions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No past sessions found. Start a new interview above!</p>
        ) : (
          <div className="space-y-4">
            {sessions.map((s, i) => (
              <div key={i} onClick={() => router.push(`/dashboard/interviews/${s._id}`)} className="p-4 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors">
                <div>
                  <h4 className="font-bold text-white">{s.title}</h4>
                  <p className="text-sm text-gray-400 mt-1">Type: {s.type} • {s.history.length} messages</p>
                </div>
                <ChevronRight className="text-gray-500" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Clock(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
