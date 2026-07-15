/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Play, Volume2, ShieldAlert } from "lucide-react";
import { ShopInfo } from "../types";

interface AdProps {
  shopInfo: ShopInfo | null;
}

export function AdFeedSlot({ shopInfo }: AdProps) {
  // If subscription is active OR ads are disabled, do not show ads.
  if (!shopInfo || shopInfo.subscription?.active || !shopInfo.adsConfig?.enabled) {
    return null;
  }

  const publisherId = shopInfo.adsConfig.adSenseId || "ca-pub-1234567890123456";

  return (
    <div className="relative my-10 p-6 bg-retro-sand stamp-border shadow-retro rounded-lg max-w-4xl mx-auto overflow-hidden halftone-bg">
      <div className="absolute top-0 right-0 bg-retro-dark text-retro-yellow px-3 py-1 font-mono text-[10px] uppercase tracking-wider rounded-bl border-l border-b border-retro-dark">
        SPONSORED BROADCAST
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1 space-y-3">
          <span className="inline-block bg-retro-clay text-white px-2 py-0.5 rounded font-mono text-xs uppercase font-bold">
            AdSense Classic
          </span>
          <h4 className="font-display font-bold text-xl text-retro-dark leading-tight">
            BALAA RETRO CASSETTE & AUDIO CO.
          </h4>
          <p className="font-sans text-sm text-retro-dark/80">
            Keep your sneakers walking and your tape deck spinning. Get 15% off authentic chrome-oxide audio cassettes and vintage portable players with code <code className="font-mono bg-retro-clay/15 px-1.5 py-0.5 text-retro-clay font-bold rounded">BALAA80S</code>.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-retro-dark/60">
            <ShieldAlert size={14} className="text-retro-clay" />
            <span>AdSense ID: {publisherId}</span>
          </div>
        </div>

        {/* Real AdSense Slot representation */}
        <div className="w-full md:w-80 h-32 bg-retro-dark flex flex-col justify-center items-center text-center p-3 border-2 border-retro-dark rounded relative">
          {/* Authentic Google AdSense tags */}
          <ins
            className="adsbygoogle block w-full h-full"
            style={{ display: "block" }}
            data-ad-client={publisherId}
            data-ad-slot="9876543210"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
          
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-retro-dark/95 text-retro-yellow border border-dashed border-retro-yellow/40 p-4">
            <Volume2 className="animate-bounce mb-1 text-retro-yellow" size={20} />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">HI-FI RETRO ADSENSE</span>
            <span className="font-mono text-[10px] text-retro-yellow/80 mt-1">RESONATING STEREO FREQUENCIES</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InterstitialAd({ shopInfo }: AdProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const shouldShow =
    shopInfo &&
    !shopInfo.subscription?.active &&
    shopInfo.adsConfig?.enabled;

  useEffect(() => {
    if (shouldShow) {
      // Trigger modal on page load after a small delay
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [shouldShow]);

  useEffect(() => {
    if (isOpen && countdown > 0) {
      const interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isOpen, countdown]);

  if (!shouldShow || !isOpen) {
    return null;
  }

  const handleClose = () => {
    if (countdown === 0) {
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-retro-dark/85 backdrop-blur-sm z-[200] flex justify-center items-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-retro-sand stamp-border shadow-retro-lg rounded-lg overflow-hidden halftone-bg animate-in fade-in zoom-in duration-300">
        
        {/* Banner header resembling vintage magazine ad */}
        <div className="bg-retro-clay p-4 text-white text-center relative border-b-4 border-retro-dark">
          <h3 className="font-heavy text-2xl uppercase tracking-wider drop-shadow-[2px_2px_0px_#12151a]">
            LIMITED COMMERCIAL
          </h3>
          <p className="font-mono text-xs text-retro-yellow font-bold uppercase tracking-widest mt-1">
            RETRO STYLE SPONSOR
          </p>
        </div>

        {/* Vintage Illustration/Text content */}
        <div className="p-6 space-y-4">
          <div className="relative h-48 bg-retro-blue border-2 border-retro-dark rounded overflow-hidden flex flex-col items-center justify-center text-center p-4 shadow-retro">
            {/* Sun circle background element */}
            <div className="absolute bottom-[-40px] w-48 h-48 rounded-full bg-retro-yellow opacity-50 blur-sm"></div>
            
            {/* Silhouette of palm trees/classic styling */}
            <div className="relative z-10 space-y-2">
              <Play className="mx-auto text-retro-clay animate-pulse" size={42} fill="currentColor" />
              <h4 className="font-display font-black text-2xl text-retro-dark italic">
                BALAA CLOTHING LTD.
              </h4>
              <p className="font-sans text-xs font-medium text-retro-dark max-w-xs mx-auto">
                "Not just fashion. An attitude of vintage disruption. Walk the streets with double-stamped premium gear."
              </p>
            </div>
          </div>

          <div className="space-y-2 text-center">
            <h5 className="font-display font-bold text-lg text-retro-dark">
              Want an Ad-Free Experience?
            </h5>
            <p className="font-sans text-xs text-retro-dark/80 max-w-sm mx-auto">
              Upgrade this shop's subscription today to unlock high-fidelity, ad-free storefront custom branding with zero delays.
            </p>
          </div>
        </div>

        {/* Action controls */}
        <div className="p-4 bg-retro-blue/30 border-t-2 border-retro-dark flex flex-col items-center gap-2">
          {countdown > 0 ? (
            <button
              disabled
              className="w-full bg-retro-dark/40 text-white font-mono text-xs py-3 px-6 rounded border-2 border-retro-dark cursor-not-allowed flex justify-center items-center gap-2"
            >
              DISMISS BROADCAST IN <span className="bg-retro-yellow text-retro-dark font-bold px-2 py-0.5 rounded animate-pulse">{countdown}S</span>
            </button>
          ) : (
            <button
              onClick={handleClose}
              className="w-full bg-retro-clay hover:bg-retro-clay/90 text-white font-mono text-xs py-3 px-6 rounded border-2 border-retro-dark shadow-retro transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none font-bold tracking-wider"
            >
              DISMISS SPONSORED BROADCAST ✕
            </button>
          )}
          <span className="font-mono text-[9px] text-retro-dark/60 uppercase">
            AdSense ID: {shopInfo.adsConfig.adSenseId || "ca-pub-1234567890123456"}
          </span>
        </div>

      </div>
    </div>
  );
}
