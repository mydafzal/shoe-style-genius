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
      whileTap={{ scale: 0.97 }}
      onClick={() => navigate(`/product/${id}`)}
      className="bg-gradient-card rounded-2xl p-3 border border-border min-w-[160px] cursor-pointer group relative overflow-hidden"
    >
      {tag && (
        <span className="absolute top-2 left-2 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
          {tag}
        </span>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); }}
        className="absolute top-2 right-2 z-10 text-muted-foreground hover:text-primary transition-colors"
      >
        <Heart size={16} />
      </button>
      <div className="aspect-square rounded-xl bg-secondary/50 flex items-center justify-center mb-3 overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{brand}</p>
      <p className="text-sm font-display font-semibold text-foreground truncate mt-0.5">{name}</p>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm font-bold text-primary">${price}</span>
        {oldPrice && (
          <span className="text-xs text-muted-foreground line-through">${oldPrice}</span>
        )}
      </div>
    </motion.div>
  );
};

export default ShoeCard;
