/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowDown, Flame, Compass, Star } from "lucide-react";
import { Product } from "../types";

interface HeroSectionProps {
  featuredProduct: Product;
  onExploreClick: () => void;
  onOrderClick: (product: Product) => void;
  onSelectCategory: (category: string) => void;
}

export default function HeroSection({
  featuredProduct,
  onExploreClick,
  onOrderClick,
  onSelectCategory,
}: HeroSectionProps) {
  return (
    <div className="relative w-full min-h-[700px] md:min-h-[850px] bg-retro-blue bg-gradient-to-b from-retro-blue to-retro-sand overflow-hidden flex flex-col justify-between items-center halftone-bg border-b-4 border-retro-dark">
      
      {/* Decorative Warm Light Leaks */}
      <div className="absolute top-10 left-[-5%] w-[40%] h-[40%] rounded-full light-leak pointer-events-none"></div>
      <div className="absolute bottom-20 right-[-5%] w-[50%] h-[40%] rounded-full light-leak-2 pointer-events-none"></div>

      {/* 1. GIANT MINIMALIST YELLOW SUN BACKGROUND */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[480px] md:h-[480px] rounded-full bg-gradient-to-b from-retro-yellow via-[#FFD700]/80 to-transparent opacity-90 flex items-center justify-center pointer-events-none select-none">
        {/* Soft sun rays lines */}
        <div className="w-[120%] h-0.5 border-t border-dashed border-retro-clay/20"></div>
      </div>

      {/* FLOATING BIRD SILHOUETTES */}
      <div className="absolute top-16 left-[15%] w-24 h-16 opacity-30 pointer-events-none">
        <svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-retro-dark">
          <path d="M5 25 Q15 5 25 25 Q35 5 45 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M55 35 Q62 20 70 35 Q78 20 85 35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="absolute top-28 right-[18%] w-16 h-12 opacity-25 pointer-events-none">
        <svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-retro-dark">
          <path d="M10 20 Q20 5 30 20 Q40 5 50 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Decorative Stamps from Flyer */}
      <div className="absolute top-1/4 left-8 hidden xl:flex flex-col space-y-4 pointer-events-none select-none z-10">
        <div className="w-16 h-16 rounded-full border-4 border-dotted border-retro-dark flex items-center justify-center transform rotate-12 opacity-40">
          <span className="text-[8px] font-bold text-center text-retro-dark">CERTIFIED<br/>STREET</span>
        </div>
        <div className="w-24 h-1 bg-retro-dark opacity-30"></div>
        <p className="text-[10px] font-mono text-retro-dark opacity-60 leading-none">
          LOC: NAIROBI, KE<br/>EST: MMXXIII<br/>REF: MSW-990
        </p>
      </div>

      {/* 2. THE TYPOGRAPHY & BRANDING LAYER */}
      {/* Giant "MSWAFI" headliner stretching across the width */}
      <div className="relative w-full pt-16 md:pt-24 flex justify-center items-center pointer-events-none select-none z-10">
        <h1 className="arched-header font-black text-[11vw] sm:text-[13vw] md:text-[15vw] leading-none tracking-tighter text-center uppercase text-retro-dark drop-shadow-[5px_5px_0px_rgba(139,69,19,1)] scale-y-105 select-none relative">
          MSWAFI
          <span className="absolute bottom-[-1vw] left-1/2 -translate-x-1/2 font-mono text-[1.5vw] tracking-[0.8em] text-retro-dark uppercase opacity-75">
            COLLECTIONS
          </span>
        </h1>
      </div>

      {/* 3. HERO SCENE WITH PRODUCT & CAR OVERLAPPING THE TYPOGRAPHY */}
      <div className="relative w-full max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-8 z-20 mt-[-2vw] md:mt-[-4vw]">
        
        {/* Left Side: Vintage Classic Car / Urban Retro Details */}
        <div className="relative w-full md:w-[48%] flex flex-col items-start justify-center py-6">
          {/* Stunning Retro Staggered typography spelling COLLECTION */}
          <div className="relative w-full flex flex-col select-none">
            <span className="font-mono text-xs text-retro-clay font-bold tracking-[0.3em] uppercase block mb-1">
              ★ URBAN ARCHIVE ★
            </span>
            <div className="relative flex flex-col font-heavy text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-retro-dark uppercase leading-[0.8] tracking-tighter">
              <span className="transform -rotate-1 origin-left drop-shadow-[3px_3px_0px_rgba(139,69,19,1)] text-retro-dark">COLL</span>
              <span className="text-retro-yellow font-black drop-shadow-[3px_3px_0px_rgba(26,26,26,1)] translate-x-4 transform rotate-2">ECT</span>
              <span className="transform -rotate-3 translate-x-1 drop-shadow-[4px_4px_0px_rgba(139,69,19,1)] text-retro-dark">ION</span>
            </div>
            
            <div className="mt-8 pt-6 border-t-2 border-dashed border-retro-dark/20 w-full max-w-sm space-y-3">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-retro-clay"></span>
                <span className="font-mono text-xs font-bold text-retro-clay uppercase tracking-wider">PREMIUM SELECTIONS</span>
              </div>
              <p className="font-sans text-xs text-retro-dark/80 leading-relaxed">
                A carefully curated directory of double-stamped vintage sneaker models, rugged desert boots, and premium leisure slides designed to capture the raw design essence of the 1970s and 80s.
              </p>
              <div className="flex items-center gap-4 text-[10px] font-mono text-retro-dark/60 pt-1">
                <span>REF: MSW-798F</span>
                <span>•</span>
                <span>VOL: 22.04</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Headline Sneaker Drop, Overlapping the "MSWAFI" heading text */}
        <div className="relative w-full md:w-[48%] flex flex-col items-center justify-center">
          
          {/* Subtle starburst star icons in background */}
          <div className="absolute top-0 left-4 text-retro-yellow animate-pulse">
            <svg className="w-6 h-6 starburst-shine" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          </div>
          <div className="absolute bottom-10 right-4 text-retro-clay animate-pulse" style={{ animationDelay: "1.5s" }}>
            <svg className="w-5 h-5 starburst-shine" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          </div>

          <div className="relative group cursor-pointer" onClick={() => onOrderClick(featuredProduct)}>
            {/* Big circular badge behind sneaker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-retro-yellow/45 border-2 border-dashed border-retro-dark/20 -z-10 animate-pulse"></div>

            {/* Giant Overlapping Sneaker Shot */}
            <img
              src={featuredProduct.imageUrl}
              alt={featuredProduct.title}
              referrerPolicy="no-referrer"
              className="max-h-64 sm:max-h-80 md:max-h-[380px] object-contain drop-shadow-[12px_12px_0px_rgba(18,21,26,0.15)] transform -rotate-[10deg] group-hover:rotate-[-4deg] group-hover:scale-105 transition-all duration-500 z-10 relative"
            />

            {/* Price Tag sticker directly under sneaker */}
            <div className="absolute bottom-4 right-10 z-20 bg-retro-dark text-retro-yellow border-2 border-retro-dark px-4 py-1.5 font-mono text-base font-bold shadow-retro-yellow rotate-[6deg] group-hover:rotate-0 transition-transform">
              Ksh {featuredProduct.price.toLocaleString()}
            </div>
          </div>

          <div className="text-center mt-3 z-20 space-y-2">
            <h3 className="font-display font-black text-xl md:text-2xl text-retro-dark uppercase tracking-tight">
              {featuredProduct.title}
            </h3>
            <p className="font-mono text-xs text-retro-clay font-bold uppercase tracking-widest">
              ★ FEATURED HEADLINE DROP ★
            </p>
            
            <button
              onClick={() => onOrderClick(featuredProduct)}
              className="mt-2 bg-retro-dark text-white hover:bg-retro-clay font-mono text-xs py-2.5 px-6 rounded-lg border-2 border-retro-dark shadow-retro hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold tracking-widest"
            >
              SECURE YOUR PAIR NOW
            </button>
          </div>

        </div>

      </div>

      {/* 4. SURREAL "SHOE-SCAPE" GROUND LANDSCAPE NAVIGATION */}
      <div className="relative w-full bg-[#ebd7c3] halftone-bg border-t-4 border-retro-dark pt-8 pb-12 px-6 flex flex-col items-center">
        
        {/* Ground Divider with slight visual wave or jagged path */}
        <div className="absolute top-[-4px] left-0 w-full h-1 bg-retro-dark"></div>

        <div className="text-center mb-6">
          <span className="font-mono text-[10px] text-retro-dark/60 uppercase block">
            — THE SHOE-SCAPE NAVIGATOR —
          </span>
          <h4 className="font-display font-bold text-sm text-retro-dark/80 uppercase tracking-widest mt-0.5">
            Sneaker silhouettes embedded directly into the earth. Click to filter categories.
          </h4>
        </div>

        {/* Sneaker shapes embedded in the dirt */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
          
          {/* Sneaker shape 1: Sneakers */}
          <button
            onClick={() => {
              onSelectCategory("Sneakers");
              onExploreClick();
            }}
            className="group relative h-20 bg-retro-clay/10 hover:bg-retro-clay/20 border-2 border-dashed border-retro-dark/40 rounded-xl flex items-center justify-between p-4 transition-all hover:border-retro-dark overflow-hidden"
          >
            {/* Sneaker silhouette graphic */}
            <div className="absolute inset-y-0 left-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 100 50" fill="currentColor" className="h-full">
                <path d="M10 40 L30 40 L40 30 L80 30 L90 20 L80 15 L50 15 L20 25 L10 40 Z" />
              </svg>
            </div>
            <div className="relative z-10 flex flex-col text-left">
              <span className="font-mono text-[9px] text-retro-clay font-bold">TERRAIN LEVEL 01</span>
              <span className="font-display font-bold text-base text-retro-dark uppercase tracking-tight">SNEAKERS</span>
            </div>
            <Flame className="text-retro-clay opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" size={20} />
          </button>

          {/* Sneaker shape 2: Boots */}
          <button
            onClick={() => {
              onSelectCategory("Boots");
              onExploreClick();
            }}
            className="group relative h-20 bg-retro-clay/10 hover:bg-retro-clay/20 border-2 border-dashed border-retro-dark/40 rounded-xl flex items-center justify-between p-4 transition-all hover:border-retro-dark overflow-hidden"
          >
            <div className="absolute inset-y-0 left-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 100 50" fill="currentColor" className="h-full">
                <path d="M15 45 L35 45 L45 35 L55 35 L60 10 L45 10 L25 25 L15 45 Z" />
              </svg>
            </div>
            <div className="relative z-10 flex flex-col text-left">
              <span className="font-mono text-[9px] text-retro-clay font-bold">TERRAIN LEVEL 02</span>
              <span className="font-display font-bold text-base text-retro-dark uppercase tracking-tight">BOOTS</span>
            </div>
            <Compass className="text-retro-clay opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" size={20} />
          </button>

          {/* Sneaker shape 3: Slides */}
          <button
            onClick={() => {
              onSelectCategory("Slides");
              onExploreClick();
            }}
            className="group relative h-20 bg-retro-clay/10 hover:bg-retro-clay/20 border-2 border-dashed border-retro-dark/40 rounded-xl flex items-center justify-between p-4 transition-all hover:border-retro-dark overflow-hidden"
          >
            <div className="absolute inset-y-0 left-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 100 50" fill="currentColor" className="h-full">
                <path d="M10 40 L80 40 L90 35 L80 30 L50 30 L20 35 L10 40 Z" />
              </svg>
            </div>
            <div className="relative z-10 flex flex-col text-left">
              <span className="font-mono text-[9px] text-retro-clay font-bold">TERRAIN LEVEL 03</span>
              <span className="font-display font-bold text-base text-retro-dark uppercase tracking-tight">SLIDES</span>
            </div>
            <Star className="text-retro-clay opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" size={20} />
          </button>

          {/* Sneaker shape 4: All Collections */}
          <button
            onClick={() => {
              onSelectCategory("All");
              onExploreClick();
            }}
            className="group relative h-20 bg-retro-yellow/15 hover:bg-retro-yellow/25 border-2 border-dashed border-retro-dark/40 rounded-xl flex items-center justify-between p-4 transition-all hover:border-retro-dark overflow-hidden"
          >
            <div className="absolute inset-y-0 left-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 100 50" fill="currentColor" className="h-full">
                <path d="M10 40 L80 40 L90 20 L50 20 L10 40 Z" />
              </svg>
            </div>
            <div className="relative z-10 flex flex-col text-left">
              <span className="font-mono text-[9px] text-retro-clay font-bold">TERRAIN LEVEL 04</span>
              <span className="font-display font-bold text-base text-retro-dark uppercase tracking-tight">ALL GLASS</span>
            </div>
            <ArrowDown className="text-retro-clay animate-bounce" size={20} />
          </button>

        </div>

      </div>

    </div>
  );
}
