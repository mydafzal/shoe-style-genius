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
  <div className="min-h-screen bg-background svg-pattern pb-24">
    <div className="px-5 pt-12 pb-6">
      <h1 className="text-xl font-display font-bold text-foreground">Profile</h1>
    </div>

    {/* Avatar */}
    <div className="px-5 mb-8">
      <div className="glass rounded-2xl p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <User size={28} className="text-primary" />
        </div>
        <div>
          <p className="text-lg font-display font-bold text-foreground">Sneaker Fan</p>
          <p className="text-xs text-muted-foreground">sneakerfan@email.com</p>
        </div>
      </div>
    </div>

    {/* Menu */}
    <div className="px-5 space-y-2">
      {menuItems.map(({ icon: Icon, label, value }) => (
        <button key={label} className="w-full glass rounded-2xl p-4 flex items-center gap-3 text-left">
          <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
            <Icon size={16} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{label}</p>
            {value && <p className="text-xs text-muted-foreground">{value}</p>}
          </div>
          <ChevronRight size={16} className="text-muted-foreground" />
        </button>
      ))}
    </div>

    {/* Sign Out */}
    <div className="px-5 mt-6">
      <button className="w-full glass rounded-2xl p-4 flex items-center gap-3 text-destructive">
        <LogOut size={16} />
        <span className="text-sm font-medium">Sign Out</span>
      </button>
    </div>

    <BottomNav />
  </div>
);

export default ProfilePage;
