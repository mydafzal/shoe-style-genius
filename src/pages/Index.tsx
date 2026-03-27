import { Search, Sparkles, MapPin, Bell, Zap, TrendingUp, ArrowRight } from "lucide-react";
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
    <div className="min-h-screen bg-background svg-pattern pb-24">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Good evening</p>
          <h1 className="text-xl font-display font-bold text-foreground">Sneakzee</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 glass rounded-full" onClick={() => {}}>
            <Bell size={18} className="text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-5 mb-6">
        <button
          onClick={() => navigate("/search")}
          className="w-full flex items-center gap-3 glass rounded-2xl px-4 py-3.5 text-muted-foreground"
        >
          <Search size={18} />
          <span className="text-sm">Search shoes, brands, or styles...</span>
        </button>
      </div>

      {/* Hero Card */}
      <div className="px-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary via-background to-secondary border border-border p-5"
        >
          {/* SVG decorative shapes */}
          <svg className="absolute top-0 right-0 opacity-10" width="200" height="200" viewBox="0 0 200 200">
            <circle cx="150" cy="50" r="80" fill="hsl(82 100% 55%)" />
            <circle cx="100" cy="120" r="40" fill="hsl(82 100% 55%)" />
          </svg>
          <svg className="absolute bottom-0 left-0 opacity-5" width="150" height="150" viewBox="0 0 150 150">
            <rect x="10" y="10" width="60" height="60" rx="15" fill="hsl(82 100% 55%)" transform="rotate(45 40 40)" />
          </svg>

          <div className="relative z-10 flex items-center">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles size={14} className="text-primary" />
                <span className="text-[10px] text-primary font-bold uppercase tracking-widest">AI Pick of the Day</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground leading-tight">
                Air Max<br />
                <span className="text-gradient">Volt</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-2 max-w-[140px]">Best price found across 4 stores</p>
              <div className="flex items-baseline gap-2 mt-3">
                <span className="text-2xl font-display font-bold text-primary">$159</span>
                <span className="text-sm text-muted-foreground line-through">$199</span>
              </div>
              <button
                onClick={() => navigate("/product/1")}
                className="mt-4 bg-primary text-primary-foreground font-display font-semibold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                View Deal <ArrowRight size={14} />
              </button>
            </div>
            <motion.img
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              src={heroShoe}
              alt="Air Max Volt"
              width={180}
              height={180}
              className="drop-shadow-2xl -mr-3"
            />
          </div>
        </motion.div>
      </div>

      {/* Quick Categories */}
      <div className="px-5 mb-8">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
          {["🏃 Running", "🚶 Walking", "⚡ Training", "🥾 Hiking", "👟 Casual"].map((cat) => (
            <button key={cat} className="glass rounded-full px-4 py-2 text-xs font-medium text-foreground whitespace-nowrap hover:bg-primary/10 hover:border-primary/30 transition-all">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Trending Section */}
      <div className="px-5 mb-8">
        <SectionHeader
          title="Trending Now"
          subtitle="Most searched this week"
          action="See All"
          onAction={() => navigate("/search")}
        />
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {shoes.slice(0, 4).map((shoe) => (
            <ShoeCard key={shoe.id} {...shoe} />
          ))}
        </div>
      </div>

      {/* AI Intelligence Banner */}
      <div className="px-5 mb-8">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/ai-advisor")}
          className="w-full glass rounded-2xl p-4 border border-primary/20 relative overflow-hidden text-left"
        >
          <svg className="absolute -right-5 -top-5 opacity-10" width="120" height="120" viewBox="0 0 120 120">
            <polygon points="60,10 110,95 10,95" fill="hsl(82 100% 55%)" />
          </svg>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center neon-glow">
              <Sparkles size={24} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-foreground text-sm">AI Shoe Advisor</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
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
          {deals.map((deal) => (
            <motion.div
              key={deal.store}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/deals")}
              className={`rounded-2xl p-4 bg-gradient-to-br ${deal.color} cursor-pointer relative overflow-hidden`}
            >
              <svg className="absolute -bottom-3 -right-3 opacity-20" width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="28" fill="white" />
              </svg>
              <p className="text-xs font-medium text-foreground/80">{deal.store}</p>
              <p className="text-sm font-display font-bold text-foreground mt-1">{deal.discount}</p>
              <p className="text-[10px] text-foreground/60 mt-2">{deal.count} shoes on sale</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Nearby Availability */}
      <div className="px-5 mb-8">
        <SectionHeader title="Available Near You" subtitle="In stock at stores nearby" action="Map" />
        <div className="space-y-3">
          {shoes.slice(0, 3).map((shoe) => (
            <motion.div
              key={shoe.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/product/${shoe.id}`)}
              className="glass rounded-2xl p-3 flex items-center gap-3 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center">
                <img src={shoe.image} alt={shoe.name} className="w-14 h-14 object-contain" loading="lazy" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-display font-semibold text-foreground truncate">{shoe.name}</p>
                <p className="text-xs text-muted-foreground">{shoe.brand}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <MapPin size={10} className="text-primary" />
                  <span className="text-[10px] text-primary font-medium">
                    {shoe.nearbyStores[0]?.name} · {shoe.nearbyStores[0]?.distance}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">${shoe.price}</p>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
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

      {/* Price Comparison Feature */}
      <div className="px-5 mb-8">
        <SectionHeader title="Best Deals Found" subtitle="AI compared prices across stores" />
        <div className="space-y-3">
          {shoes.filter(s => s.oldPrice).map((shoe) => {
            const savings = shoe.oldPrice! - shoe.price;
            const savingsPercent = Math.round((savings / shoe.oldPrice!) * 100);
            return (
              <motion.div
                key={shoe.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/product/${shoe.id}`)}
                className="glass rounded-2xl p-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                    <img src={shoe.image} alt={shoe.name} className="w-12 h-12 object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-display font-semibold text-foreground">{shoe.name}</p>
                    <p className="text-[10px] text-muted-foreground">{shoe.brand} · {shoe.stores.length} stores compared</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-display font-bold text-primary">${shoe.price}</p>
                    <p className="text-[10px] text-muted-foreground line-through">${shoe.oldPrice}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between bg-primary/5 rounded-xl px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <Zap size={12} className="text-primary" />
                    <span className="text-xs text-primary font-semibold">Save ${savings} ({savingsPercent}% off)</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">Best: {shoe.stores[0]?.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recommended For You */}
      <div className="px-5 mb-8">
        <SectionHeader title="Recommended For You" subtitle="Based on your preferences" action="See All" />
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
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
