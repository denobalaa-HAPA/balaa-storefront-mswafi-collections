/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Layers, Flame, Compass, Sparkles } from "lucide-react";

interface MoodBoardProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function MoodBoard({
  categories,
  selectedCategory,
  onSelectCategory,
}: MoodBoardProps) {
  // We'll give each category a unique visual style to make it look scattered & handcrafted
  const categoryStyles = [
    {
      bg: "bg-retro-sand",
      textColor: "text-retro-dark",
      rotation: "-rotate-2 hover:rotate-0",
      border: "border-4 border-retro-dark shadow-retro-clay",
      tapeColor: "bg-retro-yellow/80",
      tapeRotation: "rotate-6",
      icon: <Layers size={18} className="text-retro-clay" />,
    },
    {
      bg: "bg-retro-teal",
      textColor: "text-retro-dark",
      rotation: "rotate-3 hover:rotate-0",
      border: "border-4 border-retro-dark shadow-retro-yellow",
      tapeColor: "bg-retro-clay/70",
      tapeRotation: "-rotate-12",
      icon: <Flame size={18} className="text-retro-yellow animate-pulse" />,
    },
    {
      bg: "bg-retro-clay text-white",
      textColor: "text-white",
      rotation: "-rotate-3 md:-rotate-1 hover:rotate-0",
      border: "border-4 border-retro-dark shadow-retro-yellow",
      tapeColor: "bg-retro-sand/90",
      tapeRotation: "rotate-3",
      icon: <Compass size={18} className="text-retro-yellow" />,
    },
    {
      bg: "bg-retro-yellow",
      textColor: "text-retro-dark",
      rotation: "rotate-2 hover:rotate-0",
      border: "border-4 border-retro-dark shadow-retro-clay",
      tapeColor: "bg-retro-teal/85",
      tapeRotation: "-rotate-6",
      icon: <Sparkles size={18} className="text-retro-clay" />,
    },
  ];

  return (
    <div className="w-full py-10 px-4 max-w-6xl mx-auto relative">
      {/* Absolute pins or paper-clip SVGs scattered on the moodboard */}
      <div className="absolute top-0 left-10 text-retro-clay/30 select-none hidden md:block">
        <span className="font-mono text-xs">◆ PIN_REF_80S</span>
      </div>
      
      {/* Decorative label */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="bg-retro-dark text-retro-yellow px-4 py-1 rounded font-mono text-xs uppercase tracking-widest inline-flex items-center gap-2 mb-2 shadow-retro">
          <span>THE SOUND & STREET SCAPE</span>
        </div>
        <h3 className="font-display font-bold text-3xl md:text-4xl text-retro-dark uppercase tracking-tight">
          Select Your Gear
        </h3>
        <p className="font-sans text-sm text-retro-dark/75 mt-1 max-w-md">
          Explore handcrafted collections designed with raw cuts and textured finishes.
        </p>
      </div>

      {/* Moodboard container of scattered polaroid-like cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto px-4">
        {categories.map((category, index) => {
          const isSelected = selectedCategory === category;
          const style = categoryStyles[index % categoryStyles.length];

          return (
            <div
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`group relative cursor-pointer p-5 transition-all duration-300 transform select-none ${
                style.rotation
              } ${isSelected ? "scale-105 z-10" : "hover:scale-102 z-0"}`}
            >
              {/* Faux Masking Tape strip on top of paper cutout */}
              <div
                className={`absolute top-[-10px] left-[30%] -translate-x-1/2 w-24 h-6 ${style.tapeColor} ${style.tapeRotation} border border-dashed border-retro-dark/20 opacity-80 group-hover:opacity-100 z-20 shadow-sm flex items-center justify-center`}
              >
                <div className="w-full h-0.5 border-t border-dashed border-retro-dark/10"></div>
              </div>

              {/* Polaroid/Collage card */}
              <div
                className={`h-full w-full rounded p-4 flex flex-col justify-between items-center text-center transition-all ${
                  style.bg
                } ${style.border} ${
                  isSelected ? "ring-4 ring-retro-dark ring-offset-4 ring-offset-retro-blue" : ""
                }`}
              >
                {/* Visual Stamp badge representing shoe sole tread pattern or stamp */}
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-current/40 flex items-center justify-center mb-3">
                  {style.icon}
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[10px] opacity-75 uppercase tracking-wider block">
                    Collection {index + 1}
                  </span>
                  <h4 className="font-display font-black text-xl uppercase tracking-wide">
                    {category}
                  </h4>
                </div>

                <div className="mt-4 w-full pt-3 border-t border-dashed border-current/20 flex justify-between items-center">
                  <span className="font-mono text-[9px] uppercase opacity-75">
                    {isSelected ? "✦ Active" : "View"}
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-retro-dark flex items-center justify-center ${
                      isSelected ? "bg-retro-dark" : "bg-transparent"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-retro-yellow"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* Decorative shadow layer */}
              <div className="absolute inset-0 bg-retro-dark/5 -z-10 rounded-lg translate-y-1 translate-x-1 filter blur-sm"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
