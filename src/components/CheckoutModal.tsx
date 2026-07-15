/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Send, Check, Loader2, Sparkles } from "lucide-react";
import { Product, ShopInfo } from "../types";

interface CheckoutModalProps {
  product: Product;
  shopInfo: ShopInfo | null;
  onClose: () => void;
  apiBaseUrl: string;
}

export default function CheckoutModal({
  product,
  shopInfo,
  onClose,
  apiBaseUrl,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sizes = product.sizes || ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMessage("Please enter your name");
      return;
    }
    if (!customerPhone.trim()) {
      setErrorMessage("Please enter your phone number");
      return;
    }
    if (!selectedSize) {
      setErrorMessage("Please select a size");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    // Prepare payload
    const payload = {
      productId: product._id,
      productTitle: product.title,
      price: product.price,
      imageUrl: product.imageUrl,
      customerName: customerName,
      customerPhone: customerPhone,
      selectedSize: selectedSize,
    };

    try {
      const response = await fetch(`${apiBaseUrl}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1200);

    } catch (err) {
      console.error("Order submission error:", err);
      setErrorMessage("Unable to complete order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-retro-dark/85 backdrop-blur-sm z-150 flex justify-center items-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-retro-sand stamp-border shadow-retro-lg rounded-lg overflow-hidden halftone-bg animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header decoration reminiscent of ticket stubs */}
        <div className="bg-retro-dark text-white p-4 flex justify-between items-center border-b-4 border-retro-dark">
          <div className="flex items-center gap-2">
            <div className="bg-retro-yellow text-retro-dark p-1 rounded font-mono text-[10px] font-bold">
              ORDER STAMP
            </div>
            <h3 className="font-display font-bold text-lg uppercase tracking-tight">
              Express Checkout
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-retro-clay rounded-full text-white/80 hover:text-white transition-colors border border-transparent hover:border-retro-dark"
          >
            <X size={18} />
          </button>
        </div>

        {isSuccess ? (
          /* Success Screen with retro stamp animation */
          <div className="p-10 text-center space-y-6 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border-4 border-retro-clay bg-retro-yellow flex items-center justify-center animate-bounce shadow-retro">
              <Check className="text-retro-clay stroke-[3]" size={36} />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-heavy text-2xl uppercase tracking-wider text-retro-clay drop-shadow-[1px_1px_0px_#12151a]">
                ORDER REGISTERED!
              </h4>
<p className="font-sans text-sm text-retro-dark/80 max-w-sm">
                 Your order has been registered. We will contact you to confirm shortly.
               </p>
            </div>

<div className="font-mono text-xs text-retro-dark/60 border-t border-dashed border-retro-dark/20 pt-4 w-full flex items-center justify-center gap-1">
               <Loader2 className="animate-spin text-retro-clay" size={14} />
               <span>PROCESSING ORDER...</span>
             </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Selected Product Images Grid & Details */}
            <div className="space-y-3 p-3 bg-white border-2 border-retro-dark rounded-lg shadow-retro">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-base text-retro-dark leading-tight">{product.title}</h4>
                <div className="font-mono font-bold text-xs text-retro-clay shrink-0 ml-2">
                  Ksh {product.price.toLocaleString()}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {((product.product_images && product.product_images.length > 0)
                  ? product.product_images.map(img => img.image_url)
                  : [product.imageUrl]
                ).map((imgUrl, idx) => (
                  <div key={idx} className="aspect-square bg-retro-blue/30 rounded border border-retro-dark/20 flex items-center justify-center p-1 overflow-hidden">
                    <img
                      src={imgUrl}
                      alt={`${product.title} - ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="max-h-16 object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 bg-retro-clay/10 border border-retro-clay text-retro-clay font-mono text-xs rounded">
                ⚠ ERROR: {errorMessage.toUpperCase()}
              </div>
            )}

            {/* Sizes Selection Block */}
            <div className="space-y-2">
              <label className="block font-mono text-xs font-bold text-retro-dark uppercase tracking-wider">
                Select Sneaker Size (REQUIRED)
              </label>
              <div className="grid grid-cols-5 gap-2">
                {sizes.map((size) => {
                  const isSizeSelected = selectedSize === size;
                  return (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`font-mono text-xs py-2 px-1 rounded border-2 transition-all ${
                        isSizeSelected
                          ? "bg-retro-dark text-white border-retro-dark shadow-sm scale-102 font-bold"
                          : "bg-white text-retro-dark border-retro-dark/40 hover:border-retro-dark hover:bg-retro-sand/35"
                      }`}
                    >
                      {size.replace("US ", "")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Customer Information Form Fields */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block font-mono text-xs font-bold text-retro-dark uppercase tracking-wider">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Dennis Balaa"
                  className="w-full bg-white border-2 border-retro-dark/40 focus:border-retro-dark focus:ring-0 rounded-lg p-3 font-sans text-sm text-retro-dark placeholder-retro-dark/40 shadow-inner"
                />
              </div>

              <div className="space-y-1">
<label className="block font-mono text-xs font-bold text-retro-dark uppercase tracking-wider">
                   Phone Number
                 </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. +254 700 000000"
                  className="w-full bg-white border-2 border-retro-dark/40 focus:border-retro-dark focus:ring-0 rounded-lg p-3 font-sans text-sm text-retro-dark placeholder-retro-dark/40 shadow-inner"
                />
                <span className="font-mono text-[9px] text-retro-dark/60 block mt-0.5">
                  Used exclusively to confirm delivery details & verify availability.
                </span>
              </div>
            </div>

            {/* Form Footer Action */}
            <div className="pt-4 border-t border-dashed border-retro-dark/20 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto font-mono text-xs py-3 px-6 rounded border-2 border-retro-dark hover:bg-white transition-colors text-retro-dark"
              >
                CANCEL
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:flex-1 bg-retro-clay hover:bg-retro-clay/90 text-white font-mono text-xs py-3 px-6 rounded border-2 border-retro-dark shadow-retro transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none font-bold tracking-wider flex items-center justify-center gap-2 disabled:bg-retro-dark/40 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={14} />
                    <span>TRANSMITTING ORDER DATA...</span>
                  </>
                ) : (
                  <>
<Send size={14} />
                     <span>SECURE ORDER</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

        {/* Vintage stamps background decoration */}
        <div className="bg-retro-blue/20 p-2 text-center border-t border-retro-dark">
          <p className="font-mono text-[8px] text-retro-dark/50 uppercase">
            SECURED DIRECT TELEMETRY CHANNEL • MSWAFI SYSTEM 1.0
          </p>
        </div>

      </div>
    </div>
  );
}
