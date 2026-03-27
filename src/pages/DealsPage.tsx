import { Clock, Zap, Tag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ShoeCard from "@/components/ShoeCard";
import SectionHeader from "@/components/SectionHeader";
import BottomNav from "@/components/BottomNav";
import { shoes, deals } from "@/data/shoes";

const DealsPage = () => {
  const navigate = useNavigate();
  const dealsShoes = shoes.filter((s) => s.oldPrice);

  return (
    <div className="min-h-screen bg-background svg-pattern pb-24">
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-display font-bold text-foreground">Deals</h1>
        <p className="text-xs text-muted-foreground mt-0.5">Live discounts from all stores</p>
      </div>

      {/* Featured Deal Banner */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-r from-primary/20 via-primary/5 to-transparent border border-primary/20 p-5 relative overflow-hidden"
        >
          <svg className="absolute -right-10 -bottom-10 opacity-10" width="150" height="150" viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="70" fill="hsl(82 100% 55%)" />
          </svg>
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-primary" />
            <span className="text-xs text-primary font-bold uppercase tracking-widest">Flash Deal</span>
          </div>
          <h2 className="text-lg font-display font-bold text-foreground">Save up to 40% Today</h2>
          <p className="text-xs text-muted-foreground mt-1">AI found {dealsShoes.length} shoes with price drops across multiple stores</p>
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
            <Clock size={12} />
            <span>Ends in 14:32:08</span>
          </div>
        </motion.div>
      </div>

      {/* Store Sales Grid */}
      <div className="px-5 mb-8">
        <SectionHeader title="Store Sales" subtitle="Deals by retailer" />
        <div className="grid grid-cols-2 gap-3">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.store}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.97 }}
              className={`rounded-2xl p-4 bg-gradient-to-br ${deal.color} cursor-pointer relative overflow-hidden`}
            >
              <svg className="absolute -bottom-2 -right-2 opacity-20" width="50" height="50" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="23" fill="white" />
              </svg>
              <div className="flex items-center gap-1.5 mb-1">
                <Tag size={12} className="text-foreground/80" />
                <p className="text-xs font-medium text-foreground/80">{deal.store}</p>
              </div>
              <p className="text-sm font-display font-bold text-foreground">{deal.discount}</p>
              <p className="text-[10px] text-foreground/60 mt-2">{deal.count} shoes on sale</p>
              <div className="flex items-center gap-1 mt-2 text-foreground/80">
                <span className="text-[10px]">Shop</span>
                <ArrowRight size={10} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Limited Time */}
      <div className="px-5 mb-8">
        <SectionHeader title="Limited Time Offers" subtitle="Ending soon — act fast" />
        <div className="space-y-3">
          {dealsShoes.map((shoe) => {
            const savings = shoe.oldPrice! - shoe.price;
            const pct = Math.round((savings / shoe.oldPrice!) * 100);
            return (
              <motion.div
                key={shoe.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/product/${shoe.id}`)}
                className="glass rounded-2xl p-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center">
                    <img src={shoe.image} alt={shoe.name} className="w-14 h-14 object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-display font-semibold text-foreground truncate">{shoe.name}</p>
                    <p className="text-[10px] text-muted-foreground">{shoe.brand} · {shoe.stores.length} stores</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold text-primary">${shoe.price}</span>
                      <span className="text-xs text-muted-foreground line-through">${shoe.oldPrice}</span>
                      <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                        -{pct}%
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock size={10} /> 14h left
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* All Deals */}
      <div className="px-5 mb-8">
        <SectionHeader title="All Deals" />
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {shoes.map((shoe) => (
            <ShoeCard key={shoe.id} {...shoe} />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default DealsPage;
