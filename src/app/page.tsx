'use client'

import React, { useState, useEffect, useRef } from 'react'
import { 
  BookOpen, Code2, Search, SendHorizontal, Plus, MessageSquare,
  Sparkles, Menu, History, Settings, User, Bot, Zap, Shield, Globe, Cpu
} from 'lucide-react'

type ChatContext = 'general' | 'study' | 'coding' | 'research'

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  context: ChatContext;
  type?: 'code' | 'text' | 'research';
}

export default function EnhancedDashboard() {
  const [input, setInput] = useState('')
  const [activeContext, setActiveContext] = useState<ChatContext>('general')
  const [isSidebarOpen, setSidebarOpen] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, isTyping])

  const contexts = [
    { id: 'general', label: 'General AI', icon: MessageSquare, color: 'text-blue-500', desc: 'Neural Engine 4.0' },
    { id: 'study', label: 'Study Buddy', icon: BookOpen, color: 'text-green-500', desc: 'Academic Archive' },
    { id: 'coding', label: 'Code Expert', icon: Code2, color: 'text-purple-500', desc: 'Syntax Compiler' },
    { id: 'research', label: 'Researcher', icon: Search, color: 'text-orange-500', desc: 'Data Synthesis' },
  ]

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, context: activeContext };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated "Smart" Backend
    setTimeout(() => {
      const isCode = activeContext === 'coding' || input.toLowerCase().includes('code');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: isCode 
          ? `// Optimized for ${activeContext}\nfunction initSolution() {\n  return "Data processed successfully";\n}`
          : `I have synthesized the latest data regarding your request in the ${activeContext} domain. Initial analysis suggests a 98% confidence interval.`,
        context: activeContext,
        type: isCode ? 'code' : 'text'
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <div className="flex h-screen w-full bg-[#020617] text-slate-50 overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-0'} transition-all duration-500 border-r border-white/5 bg-slate-950/50 backdrop-blur-xl flex flex-col overflow-hidden z-40`}>
        <div className="p-6 flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-md opacity-50 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className="font-bold text-xl tracking-tighter">AETHER<span className="text-blue-500">.</span></span>
        </div>
        
        <div className="px-4 flex-1 overflow-y-auto space-y-8">
          <button onClick={() => setMessages([])} className="group w-full flex items-center justify-between py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 text-sm font-medium">
            <span className="flex items-center gap-2"><Plus className="h-4 w-4" /> New Session</span>
            <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400 group-hover:text-white">⌘ N</kbd>
          </button>
          
          <nav className="space-y-1">
            <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Neural Layers</p>
            {contexts.map((ctx) => (
              <button
                key={ctx.id}
                onClick={() => setActiveContext(ctx.id as ChatContext)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all relative group ${
                  activeContext === ctx.id ? "bg-blue-600/10 text-blue-400" : "hover:bg-white/5 text-slate-400"
                }`}
              >
                <ctx.icon className={`h-5 w-5 ${activeContext === ctx.id ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <div className="flex flex-col items-start">
                  <span className="font-semibold tracking-wide">{ctx.label}</span>
                  <span className="text-[10px] opacity-50 font-mono">{ctx.desc}</span>
                </div>
                {activeContext === ctx.id && <div className="absolute right-2 h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 bg-white/[0.02] border-t border-white/5 space-y-4">
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono px-2">
                <span>GPU ACCELERATION</span>
                <span className="text-green-500 animate-pulse">ACTIVE</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-2/3 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
            </div>
        </div>
      </aside>

      {/* MAIN VIEW */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#020617]">
        
        {/* Animated Background Orbs */}
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full transition-all duration-1000 blur-[120px] opacity-20 pointer-events-none ${isTyping ? 'bg-blue-600 scale-110' : 'bg-indigo-900'}`}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-900 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

        {/* Dynamic Header */}
        <header className="h-20 flex items-center px-8 justify-between border-b border-white/5 backdrop-blur-2xl z-20 shrink-0">
          <div className="flex items-center gap-6">
            <button aria-label="Toggle Menu" onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                <Menu className="h-5 w-5 text-slate-300" />
            </button>
            <div className="flex flex-col">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">{activeContext} Interface</h2>
                <div className="flex items-center gap-2 mt-0.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                    <span className="text-[10px] font-mono text-slate-500">LATENCY: 12ms</span>
                </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex gap-2">
                <div className="p-2 bg-white/5 rounded-lg border border-white/5"><Shield className="h-4 w-4 text-blue-400" /></div>
                <div className="p-2 bg-white/5 rounded-lg border border-white/5"><Globe className="h-4 w-4 text-slate-400" /></div>
             </div>
             <div className="h-10 w-10 rounded-xl border border-white/10 bg-gradient-to-tr from-slate-800 to-slate-700 p-0.5">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80" alt="Avatar" className="h-full w-full rounded-lg object-cover" />
             </div>
          </div>
        </header>

        {/* Chat Stream */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 scroll-smooth">
          <div className="max-w-4xl mx-auto pt-10 pb-44">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-10">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/40 transition duration-700"></div>
                    <Zap className="h-16 w-16 text-blue-500 relative animate-bounce [animation-duration:3s]" />
                </div>
                <div className="space-y-4">
                    <h1 className="text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/20">Aether Co-Pilot</h1>
                    <p className="text-slate-400 font-mono text-sm tracking-tighter uppercase">Initialize a session to begin neural synthesis</p>
                </div>
              </div>
            ) : (
              <div className="space-y-10">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xl transition-all ${
                        msg.role === 'assistant' ? 'bg-blue-600 ring-4 ring-blue-500/10' : 'bg-slate-800 ring-4 ring-slate-700/10'
                    }`}>
                      {msg.role === 'assistant' ? <Bot className="h-6 w-6 text-white" /> : <User className="h-6 w-6 text-slate-300" />}
                    </div>
                    
                    <div className={`group relative max-w-[85%] p-5 rounded-3xl transition-all duration-300 ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none shadow-[0_10px_30px_rgba(37,99,235,0.2)]' 
                        : 'bg-white/[0.03] border border-white/10 text-slate-200 rounded-tl-none backdrop-blur-md'
                    }`}>
                      {msg.type === 'code' ? (
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-b border-white/10 pb-2">
                                <span>TYPESCRIPT SOURCE</span>
                                <span className="text-blue-400">COPY</span>
                            </div>
                            <pre className="font-mono text-xs leading-relaxed text-blue-200">{msg.content}</pre>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed tracking-wide">{msg.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Neural Input */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#020617] via-[#020617]/95 to-transparent z-30">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
            <div className="relative group flex items-center bg-white/[0.03] border border-white/10 rounded-[2rem] p-2 pl-6 focus-within:border-blue-500/50 focus-within:bg-white/[0.05] transition-all shadow-2xl backdrop-blur-3xl">
                <Cpu className={`h-5 w-5 mr-3 transition-colors ${isTyping ? 'text-blue-500 animate-spin' : 'text-slate-500'}`} />
                <textarea
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                    placeholder={`Deploy ${activeContext} co-pilot...`}
                    className="flex-1 py-4 bg-transparent text-slate-100 focus:outline-none resize-none text-sm placeholder:text-slate-600 font-medium"
                />
                <button 
                    disabled={!input.trim() || isTyping}
                    className="ml-2 flex items-center justify-center h-12 w-12 rounded-[1.5rem] bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white transition-all shadow-lg shadow-blue-600/20"
                >
                    <SendHorizontal className="h-5 w-5" />
                </button>
            </div>
            <div className="mt-4 flex justify-center gap-6">
                {['AUTO-SAVE ON', 'ENCRYPTION AES-256', 'NEURAL-CORE V4'].map((label) => (
                    <span key={label} className="text-[9px] font-black tracking-[0.2em] text-slate-600 hover:text-blue-500/50 transition-colors cursor-default">{label}</span>
                ))}
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}