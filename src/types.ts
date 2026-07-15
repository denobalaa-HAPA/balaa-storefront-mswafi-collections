/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  stock?: number;
  sizes?: string[];
  colors?: string[];
  isFeatured?: boolean;
  product_images?: Array<{ image_url: string }>;
}

export interface Subscription {
  active: boolean;
  plan?: string;
  expiresAt?: string;
}

export interface AdsConfig {
  enabled: boolean;
  adSenseId?: string;
  interstitialFrequency?: number;
}

export interface ShopInfo {
  name: string;
  phone?: string;
  contact?: {
    email?: string;
    phone?: string;
  };
  logoUrl?: string;
  description?: string;
  currency?: string;
  subscription: Subscription;
  adsConfig: AdsConfig;
}

export interface OrderData {
  productId: string;
  productTitle: string;
  price: number;
  imageUrl: string;
  customerName: string;
  customerPhone: string;
  selectedSize?: string;
}
