import { Product, ShopInfo } from "../types";

export const FALLBACK_PRODUCTS: Product[] = [
  {
    _id: "fall-1",
    title: "Mswafi Retro '79 OG",
    price: 4800,
    description: "Inspired by the classic running culture of the late 70s. Crafted from premium split suede, breathable nylon, and structured leather details. Sits on a dual-density EVA midsole with a rugged waffle outsole for daily street traction.",
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800",
    category: "Sneakers",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Powder Blue", "Earthy Sand", "Retro Yellow"],
    isFeatured: true
  },
  {
    _id: "fall-2",
    title: "Mswafi Clay-Suede High-Top",
    price: 6500,
    description: "A bold high-top silhouette built for premium streetwear statement. Features a terracotta clay suede upper, reinforced metal eyelets, and hand-stitched detailing. Finished with a durable vulcanized crepe cupsole.",
    imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800",
    category: "Sneakers",
    sizes: ["US 8", "US 9", "US 10", "US 11"],
    colors: ["Clay Red", "Charcoal Gray"],
    isFeatured: true
  },
  {
    _id: "fall-3",
    title: "Mswafi Nomad Desert Boot",
    price: 8200,
    description: "Designed at the intersection of rugged utility and minimal elegance. Premium calf suede upper with raw-edge collars and minimal two-eyelet lacing. Lightweight natural rubber crepe sole for supreme comfort.",
    imageUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800",
    category: "Boots",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Sandstone", "Dusty Olive"],
    isFeatured: false
  },
  {
    _id: "fall-4",
    title: "Safari Buckled Suede Slide",
    price: 3200,
    description: "Ultra-premium slides crafted for standard luxury leisure. Dual adjustable nubuck leather straps with brushed copper buckles. Ergonomically molded cork-latex footbed covered in velvety suede.",
    imageUrl: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800",
    category: "Slides",
    sizes: ["US 6", "US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["Chestnut Brown", "Mamba Black"],
    isFeatured: false
  },
  {
    _id: "fall-5",
    title: "Mswafi Classic Crepe-Sole",
    price: 7800,
    description: "An iconic silhouette reconstructed for the modern tastemaker. Suede upper matched with traditional wax-dipped cotton laces and natural elastic plantation crepe rubber soles. Exceptional breathability and fit.",
    imageUrl: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800",
    category: "Boots",
    sizes: ["US 8", "US 9", "US 10", "US 11"],
    colors: ["Oak Brown", "Off-White"],
    isFeatured: false
  },
  {
    _id: "fall-6",
    title: "Mswafi low-Pro Vintage Blue",
    price: 5400,
    description: "Low-profile court classic in a faded powder-blue distress. Crafted using heavy-duty stonewashed 12oz cotton canvas with double-stitched panel reinforcement and premium leather heel tabs.",
    imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800",
    category: "Sneakers",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["Washed Teal", "Faded White"],
    isFeatured: false
  }
];

export const FALLBACK_SHOP_INFO: ShopInfo = {
  name: "Mswafi Collections",
  contact: {
    phone: "254708518856",
    email: "info@mswafi.co.ke"
  },
  phone: "254708518856", // Sample active vendor phone
  logoUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=100",
  description: "Crafted retro-vintage footwear & streetwear essentials. Heavy silhouettes, raw edges, and pure classic detailing.",
  currency: "Ksh",
  subscription: {
    active: false, // Defaulting to inactive to showcase ad integration capabilities
    plan: "Free Tier"
  },
  adsConfig: {
    enabled: true, // Defaulting to true to demonstrate AdSense & Interstitial banners
    adSenseId: "ca-pub-1234567890123456"
  }
};
