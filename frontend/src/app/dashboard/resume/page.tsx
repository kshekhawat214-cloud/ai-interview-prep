"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, Loader2, CheckCircle, User, Code, Briefcase, HelpCircle } from "lucide-react";

export default function ResumePage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [error, setError] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:8000/api/v1/resume/upload", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Upload failed");

      // Parse JSON from LLM output (remove markdown code blocks if any)
      let parsed = data.data.raw_analysis;
      if (typeof parsed === 'string') {
        const cleaned = parsed.replace(/```json/g, '').replace(/```/g, '').trim();
        try {
          parsed = JSON.parse(cleaned);
        } catch (e) {
          console.error("Failed to parse JSON", e);
        }
      }
      
      setAnalysis(parsed);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="glassmorphism p-8 border border-white/5">
        <h2 className="text-2xl font-bold mb-2">AI Resume Analyzer</h2>
        <p className="text-gray-400 mb-8">Upload your PDF resume. Our AI agent will extract your core skills, determine your experience level, and generate tailored mock interview questions.</p>

        <form onSubmit={handleUpload} className="max-w-xl">
          <div className="flex items-center justify-center w-full mb-6">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-[#00f0ff]/30 border-dashed rounded-2xl cursor-pointer bg-white/5 hover:bg-[#00f0ff]/5 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-12 h-12 text-[#00f0ff] mb-4" />
                <p className="mb-2 text-sm text-gray-400"><span className="font-semibold text-white">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500">PDF only (Max 5MB)</p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          {file && (
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-[#b026ff]/30 mb-6">
              <FileText className="text-[#b026ff]" />
              <span className="flex-1 text-sm truncate">{file.name}</span>
              <CheckCircle className="text-green-400 w-5 h-5" />
            </div>
          )}

          {error && <div className="text-red-400 text-sm mb-4">{error}</div>}

          <button
            type="submit"
            disabled={!file || loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-[#00f0ff]/80 to-[#b026ff]/80 hover:from-[#00f0ff] hover:to-[#b026ff] text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Resume"}
          </button>
        </form>
      </div>

      {analysis && typeof analysis === 'object' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glassmorphism p-8 border border-white/5"
        >
          <h3 className="text-2xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff]">
            AI Analysis Report
          </h3>
          
          <div className="grid gap-6">
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
              <h4 className="font-bold text-white mb-3 flex items-center gap-3 text-lg">
                <User className="text-[#b026ff] w-6 h-6"/> Professional Summary
              </h4>
              <p className="text-gray-300 leading-relaxed">{analysis.summary}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
               <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                  <h4 className="font-bold text-white mb-5 flex items-center gap-3 text-lg">
                    <Code className="text-[#00f0ff] w-6 h-6"/> Skills Detected
                  </h4>
                  <div className="flex flex-wrap gap-2">
                     {analysis.skills?.map((skill: string, i: number) => (
                       <span key={i} className="px-4 py-1.5 bg-[#00f0ff]/10 text-[#00f0ff] font-medium rounded-full text-sm border border-[#00f0ff]/30 shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                         {skill}
                       </span>
                     ))}
                  </div>
               </div>
               
               <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                  <h4 className="font-bold text-white mb-5 flex items-center gap-3 text-lg">
                    <Briefcase className="text-[#b026ff] w-6 h-6"/> Experience Level
                  </h4>
                  <div className="flex items-center h-full pb-8">
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                      {analysis.experience_level}
                    </p>
                  </div>
               </div>
            </div>
            
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
              <h4 className="font-bold text-white mb-5 flex items-center gap-3 text-lg">
                <HelpCircle className="text-[#00f0ff] w-6 h-6"/> Potential Interview Questions
              </h4>
              <ul className="space-y-4">
                {analysis.potential_questions?.map((q: string, i: number) => (
                   <li key={i} className="flex gap-4 text-gray-300 bg-black/40 p-5 rounded-xl border border-white/5 hover:border-[#00f0ff]/30 transition-colors">
                      <span className="text-[#00f0ff] font-bold text-lg">Q{i+1}.</span> 
                      <span className="leading-relaxed">{q}</span>
                   </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {analysis && typeof analysis === 'string' && (
         <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="glassmorphism p-8 border border-red-500/30"
       >
         <h3 className="text-xl font-bold mb-4 text-red-400">Raw Analysis (Parse Failed)</h3>
         <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm bg-black/40 p-6 rounded-xl border border-white/5">
           {analysis}
         </pre>
       </motion.div>
      )}
    </div>
  );
}
