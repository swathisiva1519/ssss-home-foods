import React from 'react';
import { 
  Send, 
  User, 
  Sparkles, 
  Search, 
  Plus, 
  MessageSquare,
  Clock,
  MoreVertical,
  Hash
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const recentChats = [
  { id: 1, title: 'Salary Negotiation Mix', time: '2h ago' },
  { id: 2, title: 'System Design Basics', time: '1d ago' },
  { id: 3, title: 'Culture Fit Prep', time: '3d ago' },
];

export function AIChat() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: "Hi Rahul! I'm your Career Coach. Whether you need help with salary negotiation, behavioral questions, or learning paths, I'm here to help. What's on your mind today?" }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const prompt = `You are an expert career coach and hiring manager. Answer the user's career related query. Keep it professional, encouraging, and highly actionable. User query: "${input}"`;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      const assistantMessage: Message = { role: 'assistant', content: result.text || "I apologize, I'm having trouble processing that right now." };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I had a temporary glitch. Could you try asking that again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar - History */}
      <div className="w-72 border-r border-border hidden md:flex flex-col bg-card-bg/20">
        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-2 primary-button py-2 text-sm mb-6">
            <Plus className="w-4 h-4" /> New Conversation
          </button>
          
          <div className="space-y-1">
             <p className="text-[10px] uppercase font-bold text-text-gray px-3 mb-2">Recent chats</p>
             {recentChats.map(chat => (
               <button key={chat.id} className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-text-gray hover:bg-white/5 hover:text-white transition-all group">
                 <div className="flex items-center gap-2 overflow-hidden">
                   <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                   <span className="truncate">{chat.title}</span>
                 </div>
                 <MoreVertical className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
               </button>
             ))}
          </div>
        </div>

        <div className="mt-auto p-4 border-t border-border">
          <div className="bg-primary-blue/5 border border-primary-blue/20 rounded-xl p-4">
             <p className="text-xs font-bold mb-2 flex items-center gap-2">
               <Hash className="w-3 h-3 text-primary-blue" /> Coach Premium
             </p>
             <p className="text-[10px] text-text-gray mb-3 leading-relaxed">Unlock advanced salary data and mock interview templates.</p>
             <button className="text-[10px] font-bold text-primary-blue hover:underline">View Plans</button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col relative">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-6 max-w-4xl mx-auto",
                msg.role === 'user' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                msg.role === 'user' ? "bg-white/5 border-border" : "bg-primary-blue/20 border-primary-blue/10"
              )}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-text-gray" /> : <Sparkles className="w-5 h-5 text-primary-blue" />}
              </div>
              <div className={cn(
                "flex-1 p-5 rounded-2xl text-sm leading-relaxed",
                msg.role === 'user' ? "bg-border/20 text-white rounded-tr-none border border-border/50" : "bg-card-bg border border-border rounded-tl-none shadow-lg shadow-black/5"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex gap-6 max-w-4xl mx-auto">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center animate-pulse">
                <Sparkles className="w-5 h-5 text-primary-blue" />
              </div>
              <div className="bg-card-bg/50 p-5 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-primary-blue/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-primary-blue/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-primary-blue/50 rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Input Overly */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark-bg via-dark-bg to-transparent">
          <div className="max-w-4xl mx-auto relative group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about your career..."
              className="w-full bg-card-bg/80 backdrop-blur-xl border border-border shadow-2xl rounded-2xl pl-6 pr-14 py-4 text-sm focus:outline-none focus:border-primary-blue transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-primary-blue text-white rounded-xl disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-[10px] text-text-gray text-center mt-3">HireMind AI can provide strategic advice but always consult with local professionals for legal contracts.</p>
        </div>
      </div>
    </div>
  );
}
