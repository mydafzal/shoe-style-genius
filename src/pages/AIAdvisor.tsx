import { useState } from "react";
import { ArrowLeft, Send, Sparkles, Bot, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ShoeCard from "@/components/ShoeCard";
import { shoes } from "@/data/shoes";

interface Message {
  role: "user" | "assistant";
  content: string;
  shoes?: typeof shoes;
}

const suggestions = [
  "Best shoes for flat feet?",
  "Comfortable walking shoes under $150",
  "Good running shoes for beginners",
  "Waterproof hiking shoes",
];

const AIAdvisor = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hey! 👋 I'm your AI Shoe Advisor. Tell me what you're looking for and I'll find the perfect pair. Ask about comfort, style, activity, foot conditions, or budget!" },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    const aiResponse: Message = {
      role: "assistant",
      content: `Great question! Based on "${input}", here are my top picks — selected for comfort, value, and performance:`,
      shoes: shoes.slice(0, 3),
    };
    setMessages((prev) => [...prev, userMsg, aiResponse]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <div className="px-5 pt-14 pb-3 flex items-center gap-3 border-b border-border/50">
        <button onClick={() => navigate(-1)} className="w-10 h-10 glass-strong rounded-full flex items-center justify-center active:scale-90 transition-transform">
          <ArrowLeft size={17} className="text-foreground" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <Sparkles size={16} className="text-primary" />
          </div>
          <div>
            <p className="text-[14px] font-display font-bold text-foreground tracking-tight">AI Shoe Advisor</p>
            <p className="text-[9px] text-primary font-display font-medium tracking-wider">Powered by Sneakzee AI</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {messages.map((msg, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
              msg.role === "assistant" ? "bg-primary/10 border border-primary/20" : "bg-secondary"
            }`}>
              {msg.role === "assistant" ? <Bot size={13} className="text-primary" /> : <User size={13} className="text-foreground" />}
            </div>
            <div className={`max-w-[80%] ${msg.role === "user" ? "text-right" : ""}`}>
              <div className={`rounded-[18px] px-4 py-3 text-[13px] leading-relaxed font-body ${
                msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-md" : "glass rounded-tl-md"
              }`}>
                {msg.content}
              </div>
              {msg.shoes && (
                <div className="flex gap-3 overflow-x-auto mt-3 pb-1">
                  {msg.shoes.map((shoe) => <ShoeCard key={shoe.id} {...shoe} />)}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {messages.length <= 1 && (
          <div className="space-y-2 mt-4">
            <p className="text-[10px] text-muted-foreground font-display uppercase tracking-wider">Try asking</p>
            {suggestions.map((s) => (
              <button key={s} onClick={() => setInput(s)}
                className="block w-full text-left glass rounded-[16px] px-4 py-3.5 text-[13px] text-foreground font-body hover:border-primary/20 transition-all active:scale-[0.98]">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="px-5 py-4 border-t border-border/50">
        <div className="flex gap-2">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about shoes..."
            className="flex-1 glass rounded-2xl px-4 py-3 text-[13px] text-foreground placeholder:text-muted-foreground outline-none font-body focus:ring-1 focus:ring-primary/50" />
          <button onClick={handleSend} disabled={!input.trim()}
            className="w-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center disabled:opacity-30 transition-opacity active:scale-90">
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
