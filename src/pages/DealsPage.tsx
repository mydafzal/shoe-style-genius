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
    <div className="min-h-screen bg-background svg-pattern pb-24 overflow-x-hidden">
      <div className="px-5 pt-14 pb-3">
        <h1 className="text-2xl font-display font-extrabold text-foreground tracking-tight">Deals</h1>
        <p className="text-[11px] text-muted-foreground mt-0.5 font-body">Live discounts from all stores</p>
      </div>

      {/* Flash Deal Banner */}
      <div className="px-5 mb-7">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-[24px] bg-gradient-to-br from-primary/15 via-primary/5 to-transparent border border-primary/15 p-5 relative overflow-hidden">
          <svg className="absolute -right-8 -bottom-8 opacity-[0.06]" width="130" height="130" viewBox="0 0 130 130">
            <circle cx="65" cy="65" r="60" fill="hsl(82 100% 55%)" />
          </svg>
          <div className="flex items-center gap-2 mb-2">
            <Zap size={14} className="text-primary" />
            <span className="text-[9px] text-primary font-display font-bold uppercase tracking-[0.2em]">Flash Deal</span>
          </div>
          <h2 className="text-[18px] font-display font-extrabold text-foreground tracking-tight">Save up to 40% Today</h2>
          <p className="text-[11px] text-muted-foreground mt-1 font-body">AI found {dealsShoes.length} shoes with price drops</p>
          <div className="flex items-center gap-2 mt-3 text-[11px] text-muted-foreground font-body">
            <Clock size={11} /><span>Ends in 14:32:08</span>
          </div>
        </motion.div>
      </div>

      {/* Store Sales */}
      <div className="px-5 mb-8">
        <SectionHeader title="Store Sales" subtitle="Deals by retailer" />
        <div className="grid grid-cols-2 gap-3">
          {deals.map((deal, i) => (
            <motion.div key={deal.store} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.96 }}
              className={`rounded-[20px] p-4 bg-gradient-to-br ${deal.color} cursor-pointer relative overflow-hidden`}>
              <svg className="absolute -bottom-2 -right-2 opacity-20" width="45" height="45" viewBox="0 0 45 45"><circle cx="22" cy="22" r="20" fill="white" /></svg>
              <div className="flex items-center gap-1.5 mb-1">
                <Tag size={10} className="text-foreground/70" />
                <p className="text-[10px] font-display font-medium text-foreground/70">{deal.store}</p>
              </div>
              <p className="text-[13px] font-display font-bold text-foreground leading-tight">{deal.discount}</p>
              <p className="text-[9px] text-foreground/50 mt-2 font-body">{deal.count} shoes on sale</p>
              <div className="flex items-center gap-1 mt-2 text-foreground/70">
                <span className="text-[9px] font-display">Shop</span><ArrowRight size={9} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Limited Time */}
      <div className="px-5 mb-8">
        <SectionHeader title="Limited Time Offers" subtitle="Ending soon" />
        <div className="space-y-2.5">
          {dealsShoes.map((shoe) => {
            const savings = shoe.oldPrice! - shoe.price;
            const pct = Math.round((savings / shoe.oldPrice!) * 100);
            return (
              <motion.div key={shoe.id} whileTap={{ scale: 0.98 }} onClick={() => navigate(`/product/${shoe.id}`)}
                className="glass rounded-[18px] p-4 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-secondary/60 flex items-center justify-center flex-shrink-0">
                    <img src={shoe.image} alt={shoe.name} className="w-11 h-11 object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-display font-semibold text-foreground truncate">{shoe.name}</p>
                    <p className="text-[10px] text-muted-foreground font-body">{shoe.brand} · {shoe.stores.length} stores</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[13px] font-display font-bold text-primary">${shoe.price}</span>
                      <span className="text-[11px] text-muted-foreground line-through">${shoe.oldPrice}</span>
                      <span className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-display font-bold">-{pct}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-body flex-shrink-0">
                    <Clock size={10} /> 14h
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* All Deals */}
      <div className="mb-8">
        <div className="px-5"><SectionHeader title="All Deals" /></div>
        <div className="flex gap-3 overflow-x-auto pl-5 pr-3 pb-1">
          {shoes.map((shoe) => <ShoeCard key={shoe.id} {...shoe} />)}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default DealsPage;
