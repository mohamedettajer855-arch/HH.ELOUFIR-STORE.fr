
import { Product } from './types';

// Global constants for the store
export const INSTAGRAM_URL = "https://www.instagram.com/eloufir.store?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

export const COLLECTIONS = [
  "YUJI", "CASABLANCA", "MOCRO MAFIA", "JERSEY", "SURVIVAL", "SHŌNEN", "CLASSICS"
];

export const CATEGORIES = [
  { name: "JERSEYS", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800" },
  { name: "OMERTA x VENUM", image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800" },
  { name: "FOOTWEAR", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
  { name: "T-SHIRT", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" },
  { name: "ACCESSORIES", image: "https://images.unsplash.com/photo-1552061011-41d32bdff401?auto=format&fit=crop&q=80&w=800" },
  { name: "SWEAT", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800" }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: "OMERTA JACKET NWR",
    price: 139.99,
    category: "SURVIVAL",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    isSoldOut: true,
    outOfStockSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ["black"],
    sizeType: 'apparel'
  },
  {
    id: 'shoe-1',
    name: "TACTICAL GHOST RUNNER",
    price: 189.99,
    category: "FOOTWEAR",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    isSoldOut: false,
    outOfStockSizes: ['39', '45'],
    colors: ["black", "red"],
    sizeType: 'shoes'
  },
  {
    id: '3',
    name: "GIBSON SWEATSHIRT",
    price: 89.99,
    category: "SURVIVAL",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
    isSoldOut: false,
    outOfStockSizes: [],
    colors: ["black", "white"],
    sizeType: 'apparel'
  }
];
