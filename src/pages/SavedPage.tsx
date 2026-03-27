import { Heart } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import ShoeCard from "@/components/ShoeCard";
import { shoes } from "@/data/shoes";

const SavedPage = () => (
  <div className="min-h-screen bg-background svg-pattern pb-24 overflow-x-hidden">
    <div className="px-5 pt-14 pb-3">
      <h1 className="text-2xl font-display font-extrabold text-foreground tracking-tight">Saved</h1>
      <p className="text-[11px] text-muted-foreground mt-0.5 font-body">Your wishlist</p>
    </div>
    <div className="px-5 mt-3">
      <div className="grid grid-cols-2 gap-3">
        {shoes.slice(0, 4).map((shoe) => <ShoeCard key={shoe.id} {...shoe} />)}
      </div>
    </div>
    <BottomNav />
  </div>
);

export default SavedPage;
