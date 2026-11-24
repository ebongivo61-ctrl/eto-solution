import { FaFlask, FaVial, FaTint, FaAppleAlt } from "react-icons/fa";

export const CATEGORIES = {
  vape: { label: "K-Pods / Vape", short: "K-Pods", icon: FaVial, blurb: "Pre-filled pods with precise, degradation-free dosing." },
  powder: { label: "Powder / Crystal", short: "Powder", icon: FaFlask, blurb: "Micronised, HPLC-verified etomidate crystal for lab work." },
  liquid: { label: "Liquid", short: "Liquid", icon: FaTint, blurb: "Stable solutions in sealed amber vials, ready to use." },
  "vape flavours": { label: "Vape Flavours", short: "Flavours", icon: FaAppleAlt, blurb: "Flavoured pod range for compliance and preference studies." },
};

export const CATEGORY_ORDER = ["vape", "powder", "liquid", "vape flavours"];

export const categoryIcon = (key) => CATEGORIES[key]?.icon || FaFlask;
export const categoryLabel = (key) => CATEGORIES[key]?.label || key;

export const priceRange = (product) => {
  const prices = product.sizes?.length ? product.sizes.map((s) => s.price || 0) : [product.price || 0];
  return { from: Math.min(...prices), to: Math.max(...prices) };
};
