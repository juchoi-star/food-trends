export interface TrendKeyword {
  id: string;
  keyword: string;
  category: "트렌드" | "건강" | "배달" | "계절" | "라이프스타일";
  rank: number;
  searchVolume: number;
  changeRate: number; // % change from yesterday
  updatedAt: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  imageUrl: string;
  publishedAt: string;
  keywords: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  address: string;
  rating: number;
  reviewCount: number;
  priceRange: "저렴" | "보통" | "고급";
  imageUrl: string;
  keywords: string[];
  tags: string[];
}

export interface Ingredient {
  id: string;
  name: string;
  season: string;
  origin: string;
  priceStatus: "하락" | "보합" | "상승";
  pricePerKg: number;
  description: string;
  imageUrl: string;
  keywords: string[];
  nutritionHighlight: string;
}

export interface DailySnapshot {
  date: string;
  keywords: TrendKeyword[];
  lastUpdated: string;
}
