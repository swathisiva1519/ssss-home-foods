import React from 'react';
import { 
  Mic2, 
  Send, 
  User, 
  Sparkles, 
  StopCircle, 
  Play,
  RotateCcw,
  Layout,
  MessageSquareOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AIInterview() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your AI Interviewer. Today we'll be practicing for a Senior Software Engineer position. Are you ready to start?" }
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
      const prompt = `You are a professional technical interviewer. The previous messages in the conversation are: ${JSON.stringify(messages)}. The user just said: "${input}". Provide a concise, professional follow-up interview question or feedback. Keep it under 3 sentences.`;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      const assistantMessage: Message = { role: 'assistant', content: result.text || "I'm sorry, I couldn't process that." };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having a little trouble connecting. Let's try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Left Chat Window */}
      <div className="flex-1 flex flex-col bg-dark-bg">
        <div className="p-4 border-b border-border flex justify-between items-center bg-card-bg/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center">
              <Mic2 className="w-5 h-5 text-primary-blue" />
            </div>
            <div>
              <h2 className="font-bold text-sm">Technical Practice</h2>
              <p className="text-[10px] text-success">Live Interview Session</p>
            </div>
          </div>
          <div className="flex gap-2">
             <button className="p-2 bg-white/5 rounded-lg text-text-gray hover:text-white"><RotateCcw className="w-4 h-4" /></button>
             <button className="primary-button py-1.5 px-4 text-xs">Finish Early</button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-2xl",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                  msg.role === 'user' ? "bg-white/5 border-border" : "bg-primary-blue/20 border-primary-blue/30"
                )}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-primary-blue" />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'user' ? "bg-border/30 text-white rounded-tr-none" : "bg-card-bg/50 border border-border rounded-tl-none"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex gap-4 max-w-2xl">
              <div className="w-8 h-8 rounded-full bg-primary-blue/10 flex items-center justify-center animate-pulse">
                <Sparkles className="w-4 h-4 text-primary-blue" />
              </div>
              <div className="bg-card-bg/30 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                <div className="w-1 h-1 bg-primary-blue rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1 h-1 bg-primary-blue rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1 h-1 bg-primary-blue rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-border bg-card-bg/20">
          <div className="max-w-3xl mx-auto flex gap-4">
            <div className="flex-1 relative group">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your response here..."
                className="w-full bg-dark-bg border border-border shadow-inner rounded-xl pl-4 pr-12 py-3.5 text-sm focus:outline-none focus:border-primary-blue transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-blue text-white rounded-lg disabled:opacity-50 disabled:grayscale transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <button className="w-12 h-12 rounded-full border border-border hover:bg-white/5 flex items-center justify-center text-text-gray hover:text-danger hover:border-danger/50 transition-all">
              <Mic2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Feedback Panel */}
      <div className="w-80 border-l border-border bg-card-bg/30 hidden xl:flex flex-col">
        <div className="p-6 border-b border-border">
          <h3 className="font-bold flex items-center gap-2">
            <Layout className="w-4 h-4 text-primary-blue" />
            Session Real-time Stats
          </h3>
        </div>
        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase font-bold text-text-gray">
              <span>Tone Neutrality</span>
              <span className="text-success">88%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
               <div className="h-full bg-success w-[88%]" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase font-bold text-text-gray">
              <span>Technical Accuracy</span>
              <span className="text-primary-blue">72%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
               <div className="h-full bg-primary-blue w-[72%]" />
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h4 className="text-xs font-bold mb-4 uppercase tracking-wider text-text-gray">Instant Feedback</h4>
            <div className="space-y-3">
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-xs font-medium text-success mb-1 flex items-center gap-1">
                  <Play className="w-3 h-3" /> Great Structure
                </p>
                <p className="text-[10px] text-success/80">You clearly defined the problem before proposing a solution.</p>
              </div>
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <p className="text-xs font-medium text-yellow-500 mb-1 flex items-center gap-1">
                  <StopCircle className="w-3 h-3" /> Watch Pacing
                </p>
                <p className="text-[10px] text-yellow-500/80">Try to be more concise in technical explanations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
