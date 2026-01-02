
export type SizeType = 'apparel' | 'shoes';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  images?: string[];
  isSoldOut: boolean;
  outOfStockSizes: string[];
  colors: string[];
  sizeType: SizeType;
  description?: string;
}

export interface Collection {
  name: string;
  image: string;
}

export interface DropVideo {
  id: string;
  url: string;
  title: string;
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  summary?: string;
  imageUrl: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  isPremium?: boolean;
}

export interface AnalystResponse {
  text: string;
  sources: { title: string; uri: string }[];
}
