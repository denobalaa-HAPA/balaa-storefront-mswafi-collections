/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, ShoppingBag, Check } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  onOrderClick: (product: Product) => void;
  currency?: string;
}

export default function ProductCard({
  product,
  onOrderClick,
  currency = "Ksh",
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Fallback sizes if not provided
  const availableSizes = product.sizes || ["US 7", "US 8", "US 9", "US 10", "US 11"];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border-4 border-retro-dark rounded-lg p-4 flex flex-col justify-between transition-all duration-300 shadow-retro hover:-translate-y-1 hover:shadow-retro-lg overflow-hidden halftone-bg"
    >
      
      {/* Decorative Vintage Circular Stamp Badge (overlapping top-left of image) */}
      <div className="absolute top-2 left-2 z-10 w-14 h-14 rounded-full border border-dashed border-retro-clay/40 flex items-center justify-center p-0.5 pointer-events-none select-none">
        <div className="w-full h-full rounded-full border border-retro-clay/20 bg-retro-sand/90 flex flex-col justify-center items-center text-center rotate-[-12deg] group-hover:rotate-[15deg] transition-all duration-500">
          <span className="font-mono text-[7px] font-bold text-retro-clay leading-none uppercase">MSWAFI</span>
          <span className="font-display font-black text-[9px] text-retro-dark leading-none uppercase mt-0.5">80S</span>
          <span className="font-mono text-[6px] text-retro-clay/80 leading-none mt-0.5">GRADE-A</span>
        </div>
      </div>

      {/* Category corner badge */}
      <div className="absolute top-3 right-3 z-10 bg-retro-dark text-white font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border border-retro-dark shadow-sm">
        {product.category}
      </div>

      {/* Image Display Area with Starburst Lens Flare */}
      <div className="relative w-full h-52 bg-retro-blue/30 border-2 border-retro-dark rounded-lg overflow-hidden flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-retro-blue/45">
        
        {/* Subtle radial light leak inside the card */}
        <div className="absolute inset-0 bg-radial-gradient from-retro-yellow/20 to-transparent pointer-events-none"></div>

        {/* Floating background decorative pattern */}
        <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none"></div>

        {/* Vintage Starburst / Lens Flare glimmers on hover */}
        {isHovered && (
          <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
            {/* Top Right Starburst */}
            <div className="absolute top-4 right-10 text-retro-yellow starburst-shine">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>
            {/* Center Left Starburst */}
            <div className="absolute bottom-6 left-8 text-white starburst-shine" style={{ animationDelay: "1s" }}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>
          </div>
        )}

        {/* Product Image */}
        <img
          src={(product.product_images && product.product_images.length > 0) ? product.product_images[0].image_url : product.imageUrl}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="max-h-44 object-contain transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-300 z-0 drop-shadow-md"
        />

        {/* Secondary Star decoration inside image frame */}
        <span className="absolute bottom-2 right-2 text-retro-dark/15 font-serif text-3xl">✦</span>
      </div>

      {/* Description & Branding */}
      <div className="space-y-3">
        <div className="space-y-1">
          <span className="font-mono text-[9px] text-retro-clay font-bold tracking-widest block uppercase">
            STREETWEAR SYSTEM
          </span>
          <h4 className="font-display font-bold text-lg text-retro-dark tracking-tight leading-snug group-hover:text-retro-clay transition-colors duration-200">
            {product.title}
          </h4>
        </div>

        {/* Product Details/Features */}
        <p className="font-sans text-xs text-retro-dark/75 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Sizes preview */}
        <div className="flex flex-wrap gap-1 items-center pt-1 border-t border-dashed border-retro-dark/10">
          <span className="font-mono text-[8px] text-retro-dark/60 uppercase mr-1">SIZES:</span>
          {availableSizes.slice(0, 4).map((size) => (
            <span
              key={size}
              className="font-mono text-[9px] bg-retro-sand/45 px-1.5 py-0.5 rounded text-retro-dark font-medium border border-retro-dark/5"
            >
              {size.replace("US ", "")}
            </span>
          ))}
          {availableSizes.length > 4 && (
            <span className="font-mono text-[9px] text-retro-clay font-bold">
              +{availableSizes.length - 4}
            </span>
          )}
        </div>

        {/* Pricing with Tilting hover state */}
        <div className="flex justify-between items-center pt-2">
          <div
            className={`bg-retro-yellow border-2 border-retro-dark text-retro-dark px-3 py-1 font-mono text-sm font-bold shadow-retro inline-block transform transition-all duration-300 ${
              isHovered ? "-rotate-6 scale-105" : ""
            }`}
          >
            {currency} {product.price.toLocaleString()}
          </div>

          {/* Action Order Button */}
          <button
            onClick={() => onOrderClick(product)}
            className="flex items-center gap-1.5 bg-retro-clay hover:bg-retro-clay/90 text-white font-mono text-xs px-3.5 py-2 rounded-lg border-2 border-retro-dark shadow-retro transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none font-bold group/btn"
          >
            <ShoppingBag size={14} className="group-hover/btn:animate-pulse" />
            <span>ORDER NOW</span>
          </button>
        </div>
      </div>

    </div>
  );
}
