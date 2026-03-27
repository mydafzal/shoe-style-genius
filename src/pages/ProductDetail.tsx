import { ArrowLeft, Heart, Share2, Star, ExternalLink, MapPin, Navigation, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { shoes } from "@/data/shoes";
import ShoeCard from "@/components/ShoeCard";
import SectionHeader from "@/components/SectionHeader";

const stockColors = {
  "in-stock": { bg: "bg-primary/10", text: "text-primary", label: "In Stock" },
  "low-stock": { bg: "bg-yellow-500/10", text: "text-yellow-400", label: "Low Stock" },
  "out-of-stock": { bg: "bg-destructive/10", text: "text-destructive", label: "Out of Stock" },
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const shoe = shoes.find((s) => s.id === id) || shoes[0];
  const similar = shoes.filter((s) => s.id !== shoe.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden pb-24">
      {/* Header */}
      <div className="px-5 pt-14 pb-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 glass-strong rounded-full flex items-center justify-center active:scale-90 transition-transform">
          <ArrowLeft size={17} className="text-foreground" />
        </button>
        <div className="flex gap-2">
          <button className="w-10 h-10 glass-strong rounded-full flex items-center justify-center"><Share2 size={16} className="text-foreground" /></button>
          <button className="w-10 h-10 glass-strong rounded-full flex items-center justify-center"><Heart size={16} className="text-foreground" /></button>
        </div>
      </div>

      {/* Product Image */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-[4/3] rounded-[28px] bg-gradient-card border border-border flex items-center justify-center overflow-hidden"
        >
          <svg className="absolute inset-0 opacity-[0.04]" width="100%" height="100%" viewBox="0 0 400 300">
            <circle cx="200" cy="150" r="120" stroke="hsl(82 100% 55%)" strokeWidth="1" fill="none" />
            <circle cx="200" cy="150" r="80" stroke="hsl(82 100% 55%)" strokeWidth="0.5" fill="none" />
          </svg>
          <motion.img
            animate={{ y: [0, -10, 0], rotate: [-5, -3, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            src={shoe.image}
            alt={shoe.name}
            width={260}
            height={260}
            className="relative z-10 drop-shadow-[0_20px_40px_rgba(184,255,0,0.12)]"
          />
          {shoe.tag && (
            <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[9px] font-display font-bold px-3 py-1 rounded-full uppercase tracking-[0.15em]">
              {shoe.tag}
            </span>
          )}
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="px-5 mb-6">
        <p className="text-[10px] text-muted-foreground font-display uppercase tracking-[0.15em]">{shoe.brand}</p>
        <h1 className="text-[26px] font-display font-extrabold text-foreground mt-1 tracking-tight leading-none">{shoe.name}</h1>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center gap-1">
            <Star size={13} className="text-primary fill-primary" />
            <span className="text-[13px] font-display font-bold text-foreground">{shoe.rating}</span>
          </div>
          <span className="text-[11px] text-muted-foreground font-body">· {shoe.category}</span>
          <a href="#" className="text-[11px] text-primary font-display font-medium ml-auto flex items-center gap-1 active:opacity-70">
            See Reviews <ExternalLink size={10} />
          </a>
        </div>
        <p className="text-[13px] text-muted-foreground mt-3 leading-relaxed font-body">{shoe.description}</p>
      </div>

      {/* Price Comparison */}
      <div className="px-5 mb-8">
        <SectionHeader title="Compare Prices" subtitle={`Found at ${shoe.stores.length} stores`} />
        <div className="space-y-2">
          {shoe.stores.sort((a, b) => a.price - b.price).map((store, i) => (
            <motion.a
              key={store.name}
              href={store.url}
              target="_blank"
              rel="noopener"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`flex items-center gap-3 rounded-[18px] p-4 border transition-all cursor-pointer active:scale-[0.98] ${
                i === 0
                  ? "bg-primary/[0.04] border-primary/20 neon-glow"
                  : "glass"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/60 flex items-center justify-center text-lg flex-shrink-0">
                {store.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[13px] font-display font-semibold text-foreground">{store.name}</p>
                  {i === 0 && (
                    <span className="text-[8px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-display font-bold tracking-wider">
                      BEST
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5 font-body">{store.shipping}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[17px] font-display font-extrabold ${i === 0 ? "text-primary" : "text-foreground"}`}>
                  ${store.price}
                </span>
                <ExternalLink size={13} className="text-muted-foreground" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Nearby Stores */}
      <div className="px-5 mb-8">
        <SectionHeader title="Available Nearby" subtitle="Live stock at stores near you" />

        {/* Mini Map */}
        <div className="rounded-[22px] overflow-hidden mb-4 border border-border bg-secondary/20 h-36 flex items-center justify-center relative">
          <svg className="absolute inset-0 opacity-[0.08]" width="100%" height="100%" viewBox="0 0 400 144">
            <line x1="0" y1="36" x2="400" y2="36" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="0" y1="72" x2="400" y2="72" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="0" y1="108" x2="400" y2="108" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="100" y1="0" x2="100" y2="144" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="200" y1="0" x2="200" y2="144" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="300" y1="0" x2="300" y2="144" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
          </svg>
          {shoe.nearbyStores.slice(0, 4).map((store, i) => (
            <div key={store.name} className="absolute" style={{ left: `${18 + i * 20}%`, top: `${25 + (i % 2) * 35}%` }}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shadow-lg ${
                store.stock === "in-stock" ? "bg-primary" : store.stock === "low-stock" ? "bg-yellow-500" : "bg-destructive"
              }`}>
                <MapPin size={13} className="text-primary-foreground" />
              </div>
            </div>
          ))}
          <button className="absolute bottom-3 right-3 glass-strong rounded-xl px-3 py-1.5 text-[10px] text-muted-foreground font-display flex items-center gap-1 active:scale-95">
            <Navigation size={10} /> Open Maps
          </button>
        </div>

        <div className="space-y-2">
          {shoe.nearbyStores.map((store, i) => {
            const status = stockColors[store.stock];
            return (
              <motion.div
                key={store.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass rounded-[18px] p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-display font-semibold text-foreground truncate">{store.name}</p>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-display font-medium flex-shrink-0 ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1 font-body">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary flex-shrink-0 ml-2">
                    <MapPin size={11} />
                    <span className="text-[11px] font-display font-semibold">{store.distance}</span>
                  </div>
                </div>
                <button className="mt-2.5 text-[11px] text-primary font-display font-medium flex items-center gap-1 active:opacity-70">
                  Get Directions <ChevronRight size={12} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Similar Shoes */}
      <div className="mb-8">
        <div className="px-5">
          <SectionHeader title="Similar Shoes" subtitle="You might also like" />
        </div>
        <div className="flex gap-3 overflow-x-auto pl-5 pr-3 pb-1">
          {similar.map((s) => (
            <ShoeCard key={s.id} {...s} />
          ))}
        </div>
      </div>

      {/* Sticky Buy Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-border/50">
        <div className="max-w-[430px] mx-auto px-5 py-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-muted-foreground font-body">Best price</p>
            <p className="text-[22px] font-display font-extrabold text-primary leading-none">${shoe.stores.sort((a, b) => a.price - b.price)[0]?.price}</p>
          </div>
          <a
            href={shoe.stores[0]?.url}
            target="_blank"
            rel="noopener"
            className="bg-primary text-primary-foreground font-display font-bold text-[13px] px-6 py-3 rounded-xl flex items-center gap-2 hover:brightness-110 transition-all active:scale-95"
          >
            Buy at {shoe.stores.sort((a, b) => a.price - b.price)[0]?.name}
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
