import { User, Settings, Bell, Ruler, Heart, MapPin, ChevronRight, LogOut } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const menuItems = [
  { icon: Ruler, label: "Shoe Size & Width", value: "US 10 · Wide" },
  { icon: Heart, label: "Favorite Brands", value: "Nike, Hoka, Brooks" },
  { icon: Bell, label: "Price Alerts", value: "3 active" },
  { icon: MapPin, label: "Location", value: "New York, NY" },
  { icon: Settings, label: "Preferences", value: "" },
];

const ProfilePage = () => (
  <div className="min-h-screen bg-background svg-pattern pb-24 overflow-x-hidden">
    <div className="px-5 pt-14 pb-3">
      <h1 className="text-2xl font-display font-extrabold text-foreground tracking-tight">Profile</h1>
    </div>
    <div className="px-5 mt-3 mb-6">
      <div className="glass-strong rounded-[22px] p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
          <User size={26} className="text-primary" />
        </div>
        <div>
          <p className="text-[17px] font-display font-bold text-foreground tracking-tight">Sneaker Fan</p>
          <p className="text-[11px] text-muted-foreground font-body">sneakerfan@email.com</p>
        </div>
      </div>
    </div>
    <div className="px-5 space-y-2">
      {menuItems.map(({ icon: Icon, label, value }) => (
        <button key={label} className="w-full glass rounded-[18px] p-4 flex items-center gap-3 text-left active:scale-[0.98] transition-transform">
          <div className="w-10 h-10 rounded-xl bg-secondary/60 flex items-center justify-center flex-shrink-0">
            <Icon size={16} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-display font-semibold text-foreground">{label}</p>
            {value && <p className="text-[11px] text-muted-foreground font-body">{value}</p>}
          </div>
          <ChevronRight size={15} className="text-muted-foreground flex-shrink-0" />
        </button>
      ))}
    </div>
    <div className="px-5 mt-6">
      <button className="w-full glass rounded-[18px] p-4 flex items-center gap-3 text-destructive active:scale-[0.98] transition-transform">
        <LogOut size={15} />
        <span className="text-[13px] font-display font-medium">Sign Out</span>
      </button>
    </div>
    <BottomNav />
  </div>
);

export default ProfilePage;
