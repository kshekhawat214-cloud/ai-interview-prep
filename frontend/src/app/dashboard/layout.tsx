"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, LayoutDashboard, FileText, Target, LogOut, Settings } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Resume AI", href: "/dashboard/resume", icon: FileText },
    { name: "Mock Interviews", href: "/dashboard/interviews", icon: Target },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="h-screen w-screen bg-[#05050f] text-white overflow-hidden relative flex">
      {/* Ambient background glows */}
      <div className="ambient-glow bg-[#00f0ff] w-[400px] h-[400px] top-[-100px] left-[-200px] opacity-20 absolute pointer-events-none" />
      <div className="ambient-glow bg-[#b026ff] w-[500px] h-[500px] bottom-[-200px] right-[-200px] opacity-20 absolute pointer-events-none" />

      {/* Sidebar - Fixed independently */}
      <aside className="w-64 h-[calc(100vh-32px)] shrink-0 glassmorphism-dark border-r border-white/5 relative z-20 flex flex-col m-4 rounded-3xl overflow-hidden">
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <Bot className="w-8 h-8 text-[#00f0ff]" />
          <span className="font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-[#00f0ff] to-[#b026ff]">
            AI PORTAL
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link key={item.name} href={item.href} className="relative block">
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? "text-white" : "text-gray-400 hover:text-white"}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? "text-[#00f0ff]" : ""}`} />
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 mt-auto">
          <button onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }} className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content - Independent Scrollable Window */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 p-8">
        <div className="max-w-6xl mx-auto min-h-full flex flex-col">
          <header className="flex justify-between items-center mb-8 shrink-0">
            <h1 className="text-3xl font-bold">Welcome Back, Agent</h1>
            <div className="glassmorphism px-4 py-2 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#b026ff]" />
              <span className="text-sm font-medium">Candidate Profile</span>
            </div>
          </header>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 min-h-0 flex flex-col pb-8 relative"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
