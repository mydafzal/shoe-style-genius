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
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 glass rounded-full">
          <ArrowLeft size={18} className="text-foreground" />
        </button>
        <div className="flex gap-2">
          <button className="p-2 glass rounded-full"><Share2 size={18} className="text-foreground" /></button>
          <button className="p-2 glass rounded-full"><Heart size={18} className="text-foreground" /></button>
        </div>
      </div>

      {/* Product Image */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square rounded-3xl bg-gradient-card border border-border flex items-center justify-center overflow-hidden"
        >
          <svg className="absolute inset-0 opacity-5" width="100%" height="100%" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="150" stroke="hsl(82 100% 55%)" strokeWidth="1" fill="none" />
            <circle cx="200" cy="200" r="100" stroke="hsl(82 100% 55%)" strokeWidth="0.5" fill="none" />
            <circle cx="200" cy="200" r="50" stroke="hsl(82 100% 55%)" strokeWidth="0.5" fill="none" />
          </svg>
          <motion.img
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            src={shoe.image}
            alt={shoe.name}
            width={300}
            height={300}
            className="relative z-10 drop-shadow-2xl"
          />
          {shoe.tag && (
            <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {shoe.tag}
            </span>
          )}
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="px-5 mb-6">
        <p className="text-xs text-muted-foreground uppercase tracking-widest">{shoe.brand}</p>
        <h1 className="text-2xl font-display font-bold text-foreground mt-1">{shoe.name}</h1>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-primary fill-primary" />
            <span className="text-sm font-semibold text-foreground">{shoe.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">· {shoe.category}</span>
          <a href="#" className="text-xs text-primary hover:underline ml-auto flex items-center gap-1">
            See Reviews <ExternalLink size={10} />
          </a>
        </div>
        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{shoe.description}</p>
      </div>

      {/* Price Comparison */}
      <div className="px-5 mb-8">
        <SectionHeader title="Compare Prices" subtitle={`Found at ${shoe.stores.length} stores`} />
        <div className="space-y-2.5">
          {shoe.stores.sort((a, b) => a.price - b.price).map((store, i) => (
            <motion.a
              key={store.name}
              href={store.url}
              target="_blank"
              rel="noopener"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-3 rounded-2xl p-4 border transition-all cursor-pointer ${
                i === 0
                  ? "bg-primary/5 border-primary/30 neon-glow"
                  : "glass"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-lg">
                {store.logo}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-display font-semibold text-foreground">{store.name}</p>
                  {i === 0 && (
                    <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full font-bold">
                      BEST PRICE
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">{store.shipping}</p>
              </div>
              <div className="text-right flex items-center gap-2">
                <span className={`text-lg font-display font-bold ${i === 0 ? "text-primary" : "text-foreground"}`}>
                  ${store.price}
                </span>
                <ExternalLink size={14} className="text-muted-foreground" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Nearby Stores */}
      <div className="px-5 mb-8">
        <SectionHeader title="Available Nearby" subtitle="Live stock at stores near you" />
        
        {/* Mini Map Placeholder */}
        <div className="rounded-2xl overflow-hidden mb-4 border border-border bg-secondary/30 h-40 flex items-center justify-center relative">
          <svg className="absolute inset-0 opacity-20" width="100%" height="100%" viewBox="0 0 400 160">
            <line x1="0" y1="40" x2="400" y2="40" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="0" y1="80" x2="400" y2="80" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="0" y1="120" x2="400" y2="120" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="100" y1="0" x2="100" y2="160" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="200" y1="0" x2="200" y2="160" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
            <line x1="300" y1="0" x2="300" y2="160" stroke="hsl(82 100% 55%)" strokeWidth="0.5" />
          </svg>
          {shoe.nearbyStores.slice(0, 4).map((store, i) => (
            <div
              key={store.name}
              className="absolute"
              style={{ left: `${20 + i * 22}%`, top: `${30 + (i % 2) * 30}%` }}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                store.stock === "in-stock" ? "bg-primary" : store.stock === "low-stock" ? "bg-yellow-500" : "bg-destructive"
              }`}>
                <MapPin size={12} className="text-primary-foreground" />
              </div>
            </div>
          ))}
          <div className="absolute bottom-2 right-2 glass rounded-lg px-2 py-1 text-[10px] text-muted-foreground flex items-center gap-1">
            <Navigation size={10} /> Open in Maps
          </div>
        </div>

        <div className="space-y-2.5">
          {shoe.nearbyStores.map((store, i) => {
            const status = stockColors[store.stock];
            return (
              <motion.div
                key={store.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-display font-semibold text-foreground">{store.name}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <MapPin size={12} />
                    <span className="text-xs font-semibold">{store.distance}</span>
                  </div>
                </div>
                <button className="mt-2 text-xs text-primary flex items-center gap-1 hover:underline">
                  Get Directions <ChevronRight size={12} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Similar Shoes */}
      <div className="px-5 mb-8">
        <SectionHeader title="Similar Shoes" subtitle="You might also like" />
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {similar.map((s) => (
            <ShoeCard key={s.id} {...s} />
          ))}
        </div>
      </div>

      {/* Sticky Buy Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border">
        <div className="max-w-[430px] mx-auto px-5 py-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Best price</p>
            <p className="text-xl font-display font-bold text-primary">${shoe.stores.sort((a, b) => a.price - b.price)[0]?.price}</p>
          </div>
          <a
            href={shoe.stores[0]?.url}
            target="_blank"
            rel="noopener"
            className="bg-primary text-primary-foreground font-display font-bold text-sm px-6 py-3 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            Buy at {shoe.stores.sort((a, b) => a.price - b.price)[0]?.name}
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
