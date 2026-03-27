import heroShoe from "@/assets/hero-shoe.png";
import shoe1 from "@/assets/shoe-1.png";
import shoe2 from "@/assets/shoe-2.png";
import shoe3 from "@/assets/shoe-3.png";
import shoe4 from "@/assets/shoe-4.png";
import shoe5 from "@/assets/shoe-5.png";

export interface Shoe {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
  rating: number;
  category: string;
  stores: Store[];
  nearbyStores: NearbyStore[];
  description: string;
}

export interface Store {
  name: string;
  price: number;
  shipping: string;
  logo: string;
  url: string;
}

export interface NearbyStore {
  name: string;
  distance: string;
  address: string;
  stock: "in-stock" | "low-stock" | "out-of-stock";
  lat: number;
  lng: number;
}

export const shoes: Shoe[] = [
  {
    id: "1",
    name: "Air Max Volt",
    brand: "Nike",
    price: 159,
    oldPrice: 199,
    image: heroShoe,
    tag: "Hot",
    rating: 4.8,
    category: "Running",
    description: "Maximum cushioning meets bold neon style. The Air Max Volt delivers responsive comfort with visible Air units and a striking volt colorway.",
    stores: [
      { name: "Amazon", price: 159, shipping: "Free 2-day", logo: "🛒", url: "#" },
      { name: "Foot Locker", price: 169, shipping: "Free shipping", logo: "👟", url: "#" },
      { name: "Nike.com", price: 199, shipping: "$8.99", logo: "✓", url: "#" },
      { name: "StockX", price: 175, shipping: "$13.95", logo: "📈", url: "#" },
    ],
    nearbyStores: [
      { name: "Foot Locker Mall Plaza", distance: "0.8 mi", address: "123 Mall Dr, Suite 4A", stock: "in-stock", lat: 40.7128, lng: -74.006 },
      { name: "Nike Factory Store", distance: "2.3 mi", address: "456 Outlet Blvd", stock: "low-stock", lat: 40.7282, lng: -73.7949 },
      { name: "Finish Line Downtown", distance: "3.1 mi", address: "789 Main St", stock: "in-stock", lat: 40.7489, lng: -73.9680 },
      { name: "Champs Sports", distance: "5.7 mi", address: "321 Commerce Ave", stock: "out-of-stock", lat: 40.6892, lng: -74.0445 },
    ],
  },
  {
    id: "2",
    name: "Ultraboost Light",
    brand: "Adidas",
    price: 145,
    image: shoe2,
    rating: 4.6,
    category: "Running",
    description: "Light, responsive, and endlessly comfortable. The Ultraboost Light brings energy return technology to your every stride.",
    stores: [
      { name: "Amazon", price: 145, shipping: "Free 2-day", logo: "🛒", url: "#" },
      { name: "Adidas.com", price: 190, shipping: "Free", logo: "⚡", url: "#" },
    ],
    nearbyStores: [
      { name: "Adidas Store", distance: "1.2 mi", address: "55 Fashion Ave", stock: "in-stock", lat: 40.7128, lng: -74.006 },
    ],
  },
  {
    id: "3",
    name: "Fresh Foam X",
    brand: "New Balance",
    price: 119,
    oldPrice: 149,
    image: shoe3,
    tag: "Sale",
    rating: 4.5,
    category: "Walking",
    description: "Plush Fresh Foam midsole for superior comfort on long walks and everyday adventures.",
    stores: [
      { name: "Amazon", price: 119, shipping: "Free 2-day", logo: "🛒", url: "#" },
      { name: "New Balance", price: 149, shipping: "$7.99", logo: "N", url: "#" },
    ],
    nearbyStores: [
      { name: "NB Factory Store", distance: "4.5 mi", address: "900 Outlet Way", stock: "in-stock", lat: 40.7128, lng: -74.006 },
    ],
  },
  {
    id: "4",
    name: "Bondi 8",
    brand: "Hoka",
    price: 165,
    image: shoe4,
    rating: 4.9,
    category: "Running",
    description: "Ultra-cushioned maximalist ride for long-distance comfort and cloud-like softness.",
    stores: [
      { name: "Hoka.com", price: 165, shipping: "Free", logo: "🏔️", url: "#" },
      { name: "REI", price: 165, shipping: "Free over $50", logo: "🌲", url: "#" },
    ],
    nearbyStores: [
      { name: "REI Co-op", distance: "3.8 mi", address: "222 Outdoor Ln", stock: "low-stock", lat: 40.7128, lng: -74.006 },
    ],
  },
  {
    id: "5",
    name: "Ghost 15",
    brand: "Brooks",
    price: 109,
    oldPrice: 140,
    image: shoe5,
    tag: "Deal",
    rating: 4.7,
    category: "Running",
    description: "Smooth transitions and soft cushioning for neutral runners seeking versatile performance.",
    stores: [
      { name: "Amazon", price: 109, shipping: "Free 2-day", logo: "🛒", url: "#" },
      { name: "Brooks", price: 140, shipping: "Free", logo: "🏃", url: "#" },
      { name: "Zappos", price: 125, shipping: "Free", logo: "👞", url: "#" },
    ],
    nearbyStores: [
      { name: "Road Runner Sports", distance: "2.1 mi", address: "333 Runner Rd", stock: "in-stock", lat: 40.7128, lng: -74.006 },
      { name: "Fleet Feet", distance: "6.2 mi", address: "444 Track St", stock: "in-stock", lat: 40.7128, lng: -74.006 },
    ],
  },
  {
    id: "6",
    name: "Cloud Runner",
    brand: "On",
    price: 155,
    image: shoe1,
    rating: 4.4,
    category: "Running",
    description: "Swiss-engineered with CloudTec® cushioning for a uniquely smooth and comfortable ride.",
    stores: [
      { name: "On.com", price: 155, shipping: "Free", logo: "☁️", url: "#" },
      { name: "Nordstrom", price: 155, shipping: "Free", logo: "🏬", url: "#" },
    ],
    nearbyStores: [
      { name: "Nordstrom Valley Fair", distance: "5.0 mi", address: "555 Luxury Dr", stock: "in-stock", lat: 40.7128, lng: -74.006 },
    ],
  },
];

export const deals = [
  { store: "Nike", discount: "Up to 40% Off", count: 124, color: "from-orange-600 to-red-600" },
  { store: "Adidas", discount: "Extra 30% Off", count: 89, color: "from-blue-600 to-indigo-600" },
  { store: "New Balance", discount: "BOGO 50% Off", count: 67, color: "from-red-600 to-pink-600" },
  { store: "Hoka", discount: "Season End Sale", count: 34, color: "from-cyan-600 to-teal-600" },
];
