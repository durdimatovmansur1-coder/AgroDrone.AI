import React, { useState, useRef, useEffect } from 'react';
import { generateConsultation } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, Cpu, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const GeminiConsultant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "Assalomu alaykum! Men AgroDrone loyihasining AI muhandisiman. Sizga qanday yordam bera olaman?\n\nMasalan:\n- Dron qanday yig'iladi?\n- Qanday motor tanlash kerak?\n- Jetson Nano nima uchun kerak?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await generateConsultation(input);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full w-full bg-agro-dark/80 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative">
      {/* Header */}
      <div className="bg-white/5 p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-agro-green flex items-center justify-center text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              <Bot size={24} />
           </div>
           <div>
              <h3 className="font-bold text-white">AI Assistant</h3>
              <p className="text-xs text-agro-green flex items-center gap-1">
                 <span className="w-1.5 h-1.5 rounded-full bg-agro-green animate-pulse"></span>
                 Online
              </p>
           </div>
        </div>
        <div className="hidden md:block text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full">
           Powered by Gemini 2.0
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div 
               key={msg.id} 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-end max-w-[85%] md:max-w-[70%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-agro-accent text-white' : 'bg-agro-green text-black'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Cpu size={16} />}
                </div>

                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-lg whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-agro-accent/10 border border-agro-accent/20 text-white rounded-br-none' 
                    : 'bg-white/5 border border-white/10 text-gray-100 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
          
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
               <div className="flex items-end gap-3">
                  <div className="w-8 h-8 rounded-full bg-agro-green text-black flex items-center justify-center">
                     <Cpu size={16} />
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-bl-none flex gap-2 items-center">
                     <span className="w-2 h-2 bg-agro-green rounded-full animate-bounce"></span>
                     <span className="w-2 h-2 bg-agro-green rounded-full animate-bounce delay-75"></span>
                     <span className="w-2 h-2 bg-agro-green rounded-full animate-bounce delay-150"></span>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-black/20 border-t border-white/5 backdrop-blur-md">
        <div className="flex gap-3 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Dron haqida savol bering..."
            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-agro-green/50 focus:ring-1 focus:ring-agro-green/50 transition-all shadow-inner"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-agro-green hover:bg-emerald-400 disabled:bg-gray-700 disabled:cursor-not-allowed text-black font-bold p-4 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};