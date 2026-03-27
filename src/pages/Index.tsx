import { Search, Sparkles, MapPin, Bell, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import heroShoe from "@/assets/hero-shoe.png";
import ShoeCard from "@/components/ShoeCard";
import SectionHeader from "@/components/SectionHeader";
import BottomNav from "@/components/BottomNav";
import { shoes, deals } from "@/data/shoes";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background svg-pattern pb-24 overflow-x-hidden">
      {/* Header */}
      <div className="px-5 pt-14 pb-3 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-muted-foreground font-body tracking-wide">Good evening</p>
          <h1 className="text-2xl font-display font-extrabold text-foreground tracking-tight">Sneakzee</h1>
        </div>
        <button className="relative w-10 h-10 glass-strong rounded-full flex items-center justify-center">
          <Bell size={17} className="text-foreground" />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-primary rounded-full animate-pulse-neon" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-5 mb-7">
        <button
          onClick={() => navigate("/search")}
          className="w-full flex items-center gap-3 glass rounded-2xl px-4 py-3.5 text-muted-foreground hover:border-primary/20 transition-colors"
        >
          <Search size={17} className="text-muted-foreground" />
          <span className="text-[13px] font-body">Search shoes, brands, or styles...</span>
        </button>
      </div>

      {/* Hero Card */}
      <div className="px-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-card border border-border p-6"
        >
          {/* SVG decorative */}
          <svg className="absolute -top-10 -right-10 opacity-[0.06]" width="250" height="250" viewBox="0 0 250 250">
            <circle cx="125" cy="125" r="120" stroke="hsl(82 100% 55%)" strokeWidth="1" fill="none" />
            <circle cx="125" cy="125" r="80" stroke="hsl(82 100% 55%)" strokeWidth="0.5" fill="none" />
            <circle cx="125" cy="125" r="40" stroke="hsl(82 100% 55%)" strokeWidth="0.5" fill="none" />
          </svg>

          <div className="relative z-10 flex items-center">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-3">
                <Sparkles size={13} className="text-primary" />
                <span className="text-[9px] text-primary font-display font-bold uppercase tracking-[0.2em]">AI Pick of the Day</span>
              </div>
              <h2 className="text-[28px] font-display font-extrabold text-foreground leading-none tracking-tight">
                Air Max
              </h2>
              <h2 className="text-[28px] font-display font-extrabold text-gradient leading-none tracking-tight">
                Volt
              </h2>
              <p className="text-[11px] text-muted-foreground mt-2.5 leading-relaxed">Best price across 4 stores</p>
              <div className="flex items-baseline gap-2 mt-3">
                <span className="text-[26px] font-display font-extrabold text-primary leading-none">$159</span>
                <span className="text-[13px] text-muted-foreground line-through">$199</span>
              </div>
              <button
                onClick={() => navigate("/product/1")}
                className="mt-5 bg-primary text-primary-foreground font-display font-bold text-[13px] px-5 py-2.5 rounded-xl flex items-center gap-2 hover:brightness-110 transition-all active:scale-95"
              >
                View Deal <ArrowRight size={14} />
              </button>
            </div>
            <motion.img
              animate={{ y: [0, -12, 0], rotate: [-5, -3, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              src={heroShoe}
              alt="Air Max Volt"
              width={170}
              height={170}
              className="drop-shadow-[0_20px_40px_rgba(184,255,0,0.15)] -mr-2"
            />
          </div>
        </motion.div>
      </div>

      {/* Quick Categories */}
      <div className="px-5 mb-8">
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {["🏃 Running", "🚶 Walking", "⚡ Training", "🥾 Hiking", "👟 Casual"].map((cat) => (
            <button key={cat} className="glass rounded-full px-4 py-2.5 text-[11px] font-display font-medium text-foreground whitespace-nowrap hover:bg-primary/10 hover:border-primary/20 transition-all active:scale-95">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div className="mb-8">
        <div className="px-5">
          <SectionHeader title="Trending Now" subtitle="Most searched this week" action="See All" onAction={() => navigate("/search")} />
        </div>
        <div className="flex gap-3 overflow-x-auto pl-5 pr-3 pb-1">
          {shoes.slice(0, 4).map((shoe) => (
            <ShoeCard key={shoe.id} {...shoe} />
          ))}
        </div>
      </div>

      {/* AI Advisor Banner */}
      <div className="px-5 mb-8">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/ai-advisor")}
          className="w-full glass rounded-[22px] p-5 border-primary/10 relative overflow-hidden text-left group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <svg className="absolute -right-6 -top-6 opacity-[0.06]" width="100" height="100" viewBox="0 0 100 100">
            <polygon points="50,5 95,90 5,90" fill="hsl(82 100% 55%)" />
          </svg>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
              <Sparkles size={22} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-foreground text-[14px] tracking-tight">AI Shoe Advisor</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5 font-body">
                "Best shoes for flat feet?" — Ask anything
              </p>
            </div>
            <ArrowRight size={16} className="text-primary" />
          </div>
        </motion.button>
      </div>

      {/* Store Sales */}
      <div className="px-5 mb-8">
        <SectionHeader title="Store Sales" subtitle="Live deals from top retailers" action="All Deals" onAction={() => navigate("/deals")} />
        <div className="grid grid-cols-2 gap-3">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.store}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/deals")}
              className={`rounded-[20px] p-4 bg-gradient-to-br ${deal.color} cursor-pointer relative overflow-hidden`}
            >
              <svg className="absolute -bottom-3 -right-3 opacity-20" width="50" height="50" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="22" fill="white" />
              </svg>
              <p className="text-[10px] font-display font-medium text-foreground/70 tracking-wide">{deal.store}</p>
              <p className="text-[14px] font-display font-bold text-foreground mt-1 leading-tight">{deal.discount}</p>
              <p className="text-[9px] text-foreground/50 mt-2.5 font-body">{deal.count} shoes on sale</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Nearby Availability */}
      <div className="px-5 mb-8">
        <SectionHeader title="Available Near You" subtitle="In stock at stores nearby" />
        <div className="space-y-2.5">
          {shoes.slice(0, 3).map((shoe, i) => (
            <motion.div
              key={shoe.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/product/${shoe.id}`)}
              className="glass rounded-[18px] p-3.5 flex items-center gap-3 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/60 flex items-center justify-center flex-shrink-0">
                <img src={shoe.image} alt={shoe.name} className="w-11 h-11 object-contain" loading="lazy" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-display font-semibold text-foreground truncate">{shoe.name}</p>
                <p className="text-[10px] text-muted-foreground font-body">{shoe.brand}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <MapPin size={9} className="text-primary" />
                  <span className="text-[10px] text-primary font-display font-medium">
                    {shoe.nearbyStores[0]?.name} · {shoe.nearbyStores[0]?.distance}
                  </span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[14px] font-display font-bold text-primary">${shoe.price}</p>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-display font-medium ${
                  shoe.nearbyStores[0]?.stock === "in-stock" ? "bg-primary/10 text-primary" :
                  shoe.nearbyStores[0]?.stock === "low-stock" ? "bg-yellow-500/10 text-yellow-400" :
                  "bg-destructive/10 text-destructive"
                }`}>
                  {shoe.nearbyStores[0]?.stock === "in-stock" ? "In Stock" :
                   shoe.nearbyStores[0]?.stock === "low-stock" ? "Low Stock" : "Out"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Best Deals Found */}
      <div className="px-5 mb-8">
        <SectionHeader title="Best Deals Found" subtitle="AI compared prices across stores" />
        <div className="space-y-2.5">
          {shoes.filter(s => s.oldPrice).map((shoe) => {
            const savings = shoe.oldPrice! - shoe.price;
            const savingsPercent = Math.round((savings / shoe.oldPrice!) * 100);
            return (
              <motion.div
                key={shoe.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/product/${shoe.id}`)}
                className="glass rounded-[18px] p-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/60 flex items-center justify-center flex-shrink-0">
                    <img src={shoe.image} alt={shoe.name} className="w-10 h-10 object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-display font-semibold text-foreground truncate">{shoe.name}</p>
                    <p className="text-[10px] text-muted-foreground font-body">{shoe.brand} · {shoe.stores.length} stores compared</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[17px] font-display font-extrabold text-primary">${shoe.price}</p>
                    <p className="text-[10px] text-muted-foreground line-through">${shoe.oldPrice}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between bg-primary/5 rounded-xl px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <Zap size={11} className="text-primary" />
                    <span className="text-[11px] text-primary font-display font-semibold">Save ${savings} ({savingsPercent}% off)</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-body">Best: {shoe.stores[0]?.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recommended */}
      <div className="mb-8">
        <div className="px-5">
          <SectionHeader title="Recommended For You" subtitle="Based on your preferences" action="See All" />
        </div>
        <div className="flex gap-3 overflow-x-auto pl-5 pr-3 pb-1">
          {shoes.slice(2).map((shoe) => (
            <ShoeCard key={shoe.id} {...shoe} />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Index;
