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
    {
      role: "assistant",
      content: "Hey! 👋 I'm your AI Shoe Advisor. Tell me what you're looking for and I'll find the perfect pair for you. You can ask about comfort, style, activity type, foot conditions, or budget!",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    const aiResponse: Message = {
      role: "assistant",
      content: `Great question! Based on "${input}", here are my top recommendations. These shoes are carefully selected for comfort, value, and performance:`,
      shoes: shoes.slice(0, 3),
    };
    setMessages((prev) => [...prev, userMsg, aiResponse]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center gap-3 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 glass rounded-full">
          <ArrowLeft size={18} className="text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles size={16} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-display font-bold text-foreground">AI Shoe Advisor</p>
            <p className="text-[10px] text-primary">Powered by Sneakzee AI</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === "assistant" ? "bg-primary/10" : "bg-secondary"
            }`}>
              {msg.role === "assistant" ? (
                <Bot size={14} className="text-primary" />
              ) : (
                <User size={14} className="text-foreground" />
              )}
            </div>
            <div className={`max-w-[80%] ${msg.role === "user" ? "text-right" : ""}`}>
              <div className={`rounded-2xl px-4 py-3 text-sm ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "glass rounded-tl-sm"
              }`}>
                {msg.content}
              </div>
              {msg.shoes && (
                <div className="flex gap-3 overflow-x-auto scrollbar-hide mt-3 pb-2">
                  {msg.shoes.map((shoe) => (
                    <ShoeCard key={shoe.id} {...shoe} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="space-y-2 mt-4">
            <p className="text-xs text-muted-foreground">Try asking:</p>
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => { setInput(s); }}
                className="block w-full text-left glass rounded-xl px-4 py-3 text-sm text-foreground hover:border-primary/30 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-5 py-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about shoes..."
            className="flex-1 glass rounded-2xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-primary text-primary-foreground rounded-2xl disabled:opacity-40 transition-opacity"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
