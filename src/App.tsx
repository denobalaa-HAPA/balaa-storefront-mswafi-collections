/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { Product, ShopInfo } from "./types";
import { FALLBACK_PRODUCTS, FALLBACK_SHOP_INFO } from "./data/fallbackData";
import HeroSection from "./components/HeroSection";
import MoodBoard from "./components/MoodBoard";
import ProductCard from "./components/ProductCard";
import CheckoutModal from "./components/CheckoutModal";
import { AdFeedSlot, InterstitialAd } from "./components/AdBanner";
import {
  Sparkles,
  RefreshCw,
  Phone,
  Compass,
  MapPin,
  Award,
  Clock,
  Shirt,
  ShieldCheck,
  Tag,
  Share2
} from "lucide-react";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  const productFeedRef = useRef<HTMLDivElement>(null);
  const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || "https://balaa-api-dgsnjr4mya-uc.a.run.app";

  // Real-time ticking clock for premium retro status bar
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Fetch products and shop metadata on page load
  useEffect(() => {
    async function fetchStorefrontData() {
      setIsLoading(true);
      try {
        const [productsRes, shopRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/products`).catch((e) => {
            console.warn("Products API fetch failed, using fallback:", e);
            return null;
          }),
          fetch(`${API_BASE_URL}/api/shop-info`).catch((e) => {
            console.warn("Shop Info API fetch failed, using fallback:", e);
            return null;
          }),
        ]);

        let fetchedProducts: Product[] = [];
        let fetchedShopInfo: ShopInfo | null = null;

        if (productsRes && productsRes.ok) {
          fetchedProducts = await productsRes.json();
        }

        if (shopRes && shopRes.ok) {
          fetchedShopInfo = await shopRes.json();
        }

        // If returned products are empty or null, merge with fallbacks
        if (!fetchedProducts || fetchedProducts.length === 0) {
          console.log("No products returned from API, mounting fallback list.");
          fetchedProducts = FALLBACK_PRODUCTS;
        }

        // If shop metadata is null, use fallback
        if (!fetchedShopInfo) {
          console.log("No shop metadata returned, mounting default profile.");
          fetchedShopInfo = FALLBACK_SHOP_INFO;
        }

        setProducts(fetchedProducts);
        setShopInfo(fetchedShopInfo);
      } catch (err) {
        console.error("Critical connection failure, defaulting to rich offline mode:", err);
        setProducts(FALLBACK_PRODUCTS);
        setShopInfo(FALLBACK_SHOP_INFO);
      } finally {
        setIsLoading(false);
      }
    }

    fetchStorefrontData();
  }, [API_BASE_URL]);

  const scrollToProducts = () => {
    if (productFeedRef.current) {
      productFeedRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Extract unique categories dynamically from active products
  const activeCategories: string[] = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))).filter((cat): cat is string => typeof cat === "string" && cat.trim() !== ""),
  ];

  // Filter products matching selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Identify featured product for hero header spotlight (fallback to first item)
  const featuredProduct = products.find((p) => p.isFeatured) || products[0] || FALLBACK_PRODUCTS[0];

  return (
    <div className="relative immersive-gradient-bg text-retro-dark min-h-screen font-sans overflow-x-hidden p-0 m-0">
      
      {/* GLOBAL FILM GRAIN & NOISE LAYER */}
      <div className="film-grain"></div>

      {/* TOP ANNOUNCEMENT MARQUEE BAR */}
      <div className="bg-retro-dark text-white py-2.5 font-mono text-[9px] md:text-xs uppercase tracking-[0.2em] overflow-hidden whitespace-nowrap border-b-2 border-retro-dark select-none relative z-50">
        <div className="inline-block animate-marquee">
          ✦ MSWAFI COLLECTIONS: PREMIUM RETRO STREET FOOTWEAR & APPAREL • SHIPPED NATIONWIDE IN KENYA ✦ PRE-ORDER NOW FOR SECURE DELIVERY ✦ BALAA COLLABORATIVE HUB ✦ &nbsp;&nbsp;
        </div>
        <div className="inline-block animate-marquee" style={{ animationDelay: "-10s" }}>
          ✦ MSWAFI COLLECTIONS: PREMIUM RETRO STREET FOOTWEAR & APPAREL • SHIPPED NATIONWIDE IN KENYA ✦ PRE-ORDER NOW FOR SECURE DELIVERY ✦ BALAA COLLABORATIVE HUB ✦ &nbsp;&nbsp;
        </div>
      </div>

      {/* TOP COMPACT NAV BAR */}
      <header className="bg-[#cadbe5]/85 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b-2 border-retro-dark sticky top-0 z-40 select-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-retro-clay flex items-center justify-center font-display font-black text-white text-base shadow-retro">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-sm uppercase tracking-tight">MSWAFI</span>
            <span className="font-mono text-[8px] text-retro-clay font-bold leading-none">STREETWEAR</span>
          </div>
        </div>

        {/* Real-time retro ticking clock & active tags */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-retro-dark/70 bg-white/50 px-2.5 py-1 rounded border border-retro-dark/10">
            <Clock size={12} className="text-retro-clay" />
            <span>{currentTime.toLocaleTimeString()} EAT</span>
          </div>
          <a
            href="https://maps.app.goo.gl/XVpdQnbn3G755R8Q9"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-retro-sand hover:bg-retro-yellow border border-retro-dark px-3 py-1 rounded font-mono text-[10px] font-bold text-retro-dark shadow-sm flex items-center gap-1.5 transition-all duration-200 active:translate-y-px cursor-pointer"
          >
            <MapPin size={11} className="text-retro-clay animate-pulse" />
            <span>GET DIRECTIONS & MAPS</span>
          </a>
        </div>
      </header>

      {/* SPONSOR POPUP (INTERSTITIAL AD) */}
      {shopInfo && <InterstitialAd shopInfo={shopInfo} />}

      {/* Loading Screen */}
      {isLoading ? (
        <div className="w-full min-h-[600px] flex flex-col justify-center items-center p-8 space-y-4">
          <div className="relative w-20 h-20">
            {/* Spinning vinyl record silhouette loader */}
            <div className="w-20 h-20 rounded-full border-4 border-dashed border-retro-clay animate-spin flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-retro-dark flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-retro-yellow"></div>
              </div>
            </div>
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-retro-clay animate-pulse">
            TRANSMITTING ANALOG SIGNAL...
          </p>
          <span className="font-mono text-[9px] text-retro-dark/60">
            RETRIEVING INVENTORY FOR MSWAFI COLLECTIONS
          </span>
        </div>
      ) : (
        /* MAIN APPLICATION WRAPPER */
        <>
          {/* HERO SECTOR */}
          <HeroSection
            featuredProduct={featuredProduct}
            onExploreClick={scrollToProducts}
            onOrderClick={setCheckoutProduct}
            onSelectCategory={setSelectedCategory}
          />

          {/* MOODBOARD SECTOR */}
          <MoodBoard
            categories={activeCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* PRODUCT GALLERY AREA */}
          <section
            ref={productFeedRef}
            className="w-full max-w-6xl mx-auto px-6 py-12 space-y-10"
          >
            {/* Gallery Label Headings */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-4 border-retro-dark pb-4">
              <div>
                <span className="font-mono text-xs text-retro-clay font-bold uppercase tracking-widest block">
                  INVENTORY LOG • INDEXED
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl text-retro-dark uppercase tracking-tight mt-0.5">
                  {selectedCategory === "All" ? "Full Catalog" : `${selectedCategory} Collection`}
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-retro-dark/60 bg-white/40 px-3 py-1.5 rounded border border-retro-dark/10">
                <span>Showing {filteredProducts.length} premium articles</span>
              </div>
            </div>

            {/* Empty States */}
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-lg border-4 border-retro-dark shadow-retro space-y-4">
                <p className="font-display font-bold text-lg">No Items Indexed under "{selectedCategory}"</p>
                <p className="font-sans text-xs text-retro-dark/70">
                  Please refine your active catalog selections or trigger the master refresh below.
                </p>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="bg-retro-yellow text-retro-dark font-mono text-xs py-2 px-4 rounded border-2 border-retro-dark shadow-retro hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                >
                  RESET GRID TO ALL
                </button>
              </div>
            ) : (
              /* Asymmetrical Product Grid with customized layout spacing */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onOrderClick={setCheckoutProduct}
                  />
                ))}
              </div>
            )}

            {/* SPONSORING AD SLOT (IF SUBSCRIPTION INACTIVE AND ADS ENABLED) */}
            {shopInfo && <AdFeedSlot shopInfo={shopInfo} />}

          </section>

          {/* EXTRA BRAND BENEFITS & ATTRIBUTES */}
          <section className="w-full bg-[#ebd7c3]/40 border-t-2 border-b-2 border-retro-dark py-12 px-6">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-retro-clay/10 border-2 border-retro-dark flex items-center justify-center mx-auto md:mx-0">
                  <Shirt className="text-retro-clay" size={18} />
                </div>
                <h4 className="font-display font-bold text-lg text-retro-dark uppercase tracking-tight">Authentic Craft</h4>
                <p className="font-sans text-xs text-retro-dark/75">
                  Every drop is double-stamped and stitched to retro specs. Hand-selected fabrics, split suedes, and heavy crepe cupsoles.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-retro-clay/10 border-2 border-retro-dark flex items-center justify-center mx-auto md:mx-0">
                  <ShieldCheck className="text-retro-clay" size={18} />
                </div>
                <h4 className="font-display font-bold text-lg text-retro-dark uppercase tracking-tight">WhatsApp Secured</h4>
                <p className="font-sans text-xs text-retro-dark/75">
                  Direct communication channels with our main delivery team. Clear delivery updates, size checks, and easy mobile payments.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-retro-clay/10 border-2 border-retro-dark flex items-center justify-center mx-auto md:mx-0">
                  <Tag className="text-retro-clay" size={18} />
                </div>
                <h4 className="font-display font-bold text-lg text-retro-dark uppercase tracking-tight">Balaa Ecosystem</h4>
                <p className="font-sans text-xs text-retro-dark/75">
                  Integrated directly with BALAA API systems, driving live inventory logs with flawless loading mechanics and zero fluff.
                </p>
              </div>
            </div>
          </section>

          {/* MASTER FOOTER SECTOR */}
          <footer className="w-full bg-retro-dark text-white pt-12 pb-16 px-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-retro-clay via-retro-yellow to-retro-teal"></div>
            
            {/* Background design accents */}
            <div className="absolute bottom-[-20px] right-[-20px] text-white/5 font-heavy text-[15vw] select-none pointer-events-none uppercase">
              MSWAFI
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              
              {/* Branding Section */}
              <div className="space-y-4 md:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-retro-yellow text-retro-dark flex items-center justify-center font-display font-black text-xl shadow-retro-clay">
                    M
                  </div>
                  <div>
                    <h3 className="font-heavy text-xl uppercase tracking-wider">MSWAFI</h3>
                    <p className="font-mono text-[9px] text-retro-yellow font-bold uppercase tracking-widest leading-none">
                      COLLECTIONS STREETWEAR
                    </p>
                  </div>
                </div>
                <p className="font-sans text-xs text-white/70 max-w-sm">
                  {shopInfo?.description || FALLBACK_SHOP_INFO.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="font-mono text-[9px] border border-white/20 px-2 py-0.5 rounded uppercase">SUEDE HEELS</span>
                  <span className="font-mono text-[9px] border border-white/20 px-2 py-0.5 rounded uppercase">HEAVY RUBBER</span>
                  <span className="font-mono text-[9px] border border-white/20 px-2 py-0.5 rounded uppercase">CLASSIC VIBES</span>
                </div>
              </div>

              {/* Quick Contacts */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm text-retro-yellow uppercase tracking-widest">
                  TELEPHONY CHANNELS
                </h4>
                <ul className="space-y-2 font-mono text-xs text-white/80">
                  <li className="flex items-center gap-2">
                    <Phone size={14} className="text-retro-clay" />
                    <span>+{shopInfo?.phone || FALLBACK_SHOP_INFO.phone}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin size={14} className="text-retro-clay" />
                    <span>Nairobi Streetwear Depot, KE</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Award size={14} className="text-retro-clay" />
                    <span>Active License #89201</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Credit Strip */}
            <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 font-mono text-[10px] text-white/40">
              <p>© 2026 MSWAFI COLLECTIONS. ALL RIGHTS DIRECTED TO THE STREETS.</p>
              <div className="flex items-center gap-2">
                <span>POWERED BY BALAA MULTIPLEX</span>
                <span className="text-retro-yellow">•</span>
                <span>MSWAFI STOREFRONT HUB</span>
              </div>
            </div>

          </footer>

          {/* ACTIVE CHECKOUT MODAL DRAWER */}
          {checkoutProduct && (
            <CheckoutModal
              product={checkoutProduct}
              shopInfo={shopInfo}
              apiBaseUrl={API_BASE_URL}
              onClose={() => setCheckoutProduct(null)}
            />
          )}
        </>
      )}

    </div>
  );
}
