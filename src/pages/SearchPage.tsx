import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ShoeCard from "@/components/ShoeCard";
import BottomNav from "@/components/BottomNav";
import { shoes } from "@/data/shoes";

const categories = ["All", "Running", "Walking", "Casual", "Training", "Hiking"];
const brands = ["Nike", "Adidas", "New Balance", "Hoka", "Brooks", "On"];

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const filtered = shoes.filter((shoe) => {
    const matchesQuery = !query || shoe.name.toLowerCase().includes(query.toLowerCase()) || shoe.brand.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = activeCategory === "All" || shoe.category === activeCategory;
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(shoe.brand);
    return matchesQuery && matchesCategory && matchesBrand;
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen bg-background svg-pattern pb-24">
      {/* Search Header */}
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-display font-bold text-foreground mb-4">Search</h1>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 glass rounded-2xl px-4 py-3">
            <Search size={18} className="text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Running shoes, waterproof..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery("")}><X size={16} className="text-muted-foreground" /></button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-2xl transition-all ${showFilters ? "bg-primary text-primary-foreground" : "glass text-foreground"}`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-5 overflow-hidden"
          >
            <div className="pb-4">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Brands</p>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedBrands.includes(brand)
                        ? "bg-primary text-primary-foreground"
                        : "glass text-foreground"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories */}
      <div className="px-5 mb-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-5">
        <p className="text-xs text-muted-foreground mb-4">{filtered.length} results</p>
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((shoe) => (
            <ShoeCard key={shoe.id} {...shoe} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-sm">No shoes found</p>
            <p className="text-xs text-muted-foreground mt-1">Try different keywords or filters</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default SearchPage;
