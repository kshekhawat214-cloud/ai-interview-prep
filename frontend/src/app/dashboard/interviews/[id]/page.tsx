"use client";

import { useState, useEffect, useRef, use } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Loader2 } from "lucide-react";

export default function InterviewChatPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params using React.use()
  const resolvedParams = use(params);
  const sessionId = resolvedParams.id;
  
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sessionInfo, setSessionInfo] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load session info
    fetch(`http://localhost:8000/api/v1/interview/session/${sessionId}`)
      .then(res => res.json())
      .then(data => {
        setSessionInfo(data);
        setMessages(data.history || []);
      });

    // Initialize WebSocket
    const socket = new WebSocket(`ws://localhost:8000/api/v1/interview/ws/${sessionId}`);
    
    socket.onopen = () => console.log("WebSocket connected");
    
    let currentStreamText = "";
    
    socket.onmessage = (event) => {
      if (event.data === "[DONE]") {
        setIsStreaming(false);
        currentStreamText = "";
      } else {
        setIsStreaming(true);
        currentStreamText += event.data;
        
        setMessages(prev => {
          const lastMsg = prev[prev.length - 1];
          if (lastMsg && lastMsg.role === "ai" && lastMsg.isStreaming) {
            return [...prev.slice(0, -1), { ...lastMsg, content: currentStreamText }];
          } else {
            return [...prev, { role: "ai", content: currentStreamText, isStreaming: true }];
          }
        });
      }
    };

    setWs(socket);

    return () => socket.close();
  }, [sessionId]);

  useEffect(() => {
    // Auto-scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !ws || isStreaming) return;

    setMessages(prev => [...prev, { role: "user", content: input }]);
    ws.send(input);
    setInput("");
    setIsStreaming(true);
    
    // Add placeholder for incoming stream
    setMessages(prev => [...prev, { role: "ai", content: "", isStreaming: true }]);
  };

  return (
    <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col bg-[#05050f]/50 border border-white/5 rounded-3xl overflow-hidden w-full">
      {/* Header */}
      <div className="p-4 border-b border-white/5 glassmorphism flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#b026ff] flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold">{sessionInfo?.title || "Loading..."}</h3>
            <p className="text-xs text-[#00f0ff]">Status: {ws ? "Connected" : "Connecting..."}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === "user" 
                ? "bg-gradient-to-r from-[#b026ff]/80 to-[#00f0ff]/80 text-white rounded-tr-sm" 
                : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-sm"
            }`}>
              <div className="flex items-center gap-2 mb-2 opacity-50 text-xs">
                {msg.role === "user" ? <User className="w-3 h-3"/> : <Bot className="w-3 h-3"/>}
                {msg.role === "user" ? "You" : `${sessionInfo?.type || "AI"} Interviewer`}
              </div>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              {msg.isStreaming && <span className="inline-block w-2 h-4 ml-1 bg-[#00f0ff] animate-pulse"/>}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-4 glassmorphism border-t border-white/5 z-10">
        <form onSubmit={sendMessage} className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isStreaming || !ws}
            placeholder={isStreaming ? "AI is typing..." : "Type your response..."}
            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#00f0ff]/50 transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isStreaming || !ws || !input.trim()}
            className="absolute right-2 p-3 bg-[#00f0ff] text-black rounded-full hover:bg-white transition-colors disabled:opacity-50"
          >
            {isStreaming ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>
      </div>
    </div>
  );
}
