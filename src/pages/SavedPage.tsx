import { Heart } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import ShoeCard from "@/components/ShoeCard";
import { shoes } from "@/data/shoes";

const SavedPage = () => (
  <div className="min-h-screen bg-background svg-pattern pb-24">
    <div className="px-5 pt-12 pb-4">
      <h1 className="text-xl font-display font-bold text-foreground">Saved</h1>
      <p className="text-xs text-muted-foreground mt-0.5">Your wishlist</p>
    </div>
    <div className="px-5">
      <div className="grid grid-cols-2 gap-3">
        {shoes.slice(0, 4).map((shoe) => (
          <ShoeCard key={shoe.id} {...shoe} />
        ))}
      </div>
      {shoes.length === 0 && (
        <div className="text-center py-20">
          <Heart size={40} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-sm text-muted-foreground">No saved shoes yet</p>
        </div>
      )}
    </div>
    <BottomNav />
  </div>
);

export default SavedPage;
