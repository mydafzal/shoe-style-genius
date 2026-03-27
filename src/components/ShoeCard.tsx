import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface ShoeCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
}

const ShoeCard = ({ id, name, brand, price, oldPrice, image, tag }: ShoeCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileTap={{ scale: 0.96 }}
      onClick={() => navigate(`/product/${id}`)}
      className="bg-gradient-card rounded-[20px] p-3.5 border border-border min-w-[155px] cursor-pointer group relative overflow-hidden"
    >
      {tag && (
        <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[9px] font-display font-bold px-2.5 py-1 rounded-full uppercase tracking-[0.15em]">
          {tag}
        </span>
      )}
      <button
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full glass-strong flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
      >
        <Heart size={13} />
      </button>
      <div className="aspect-square rounded-2xl bg-secondary/40 flex items-center justify-center mb-3 overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-[85%] h-[85%] object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
        />
      </div>
      <p className="text-[10px] text-muted-foreground font-body font-medium uppercase tracking-[0.12em]">{brand}</p>
      <p className="text-[13px] font-display font-semibold text-foreground truncate mt-0.5 leading-tight">{name}</p>
      <div className="flex items-center gap-2 mt-1.5">
        <span className="text-[13px] font-display font-bold text-primary">${price}</span>
        {oldPrice && (
          <span className="text-[11px] text-muted-foreground line-through">${oldPrice}</span>
        )}
      </div>
    </motion.div>
  );
};

export default ShoeCard;
