import type { TrendKeyword, Article, Restaurant, Ingredient } from "@/types";

export const MOCK_KEYWORDS: TrendKeyword[] = [
  { id: "k1", keyword: "혼밥", category: "라이프스타일", rank: 1, searchVolume: 98400, changeRate: 5.2, updatedAt: new Date().toISOString() },
  { id: "k2", keyword: "건강식", category: "건강", rank: 2, searchVolume: 87200, changeRate: 12.1, updatedAt: new Date().toISOString() },
  { id: "k3", keyword: "배달음식", category: "배달", rank: 3, searchVolume: 82100, changeRate: -3.4, updatedAt: new Date().toISOString() },
  { id: "k4", keyword: "밀키트", category: "트렌드", rank: 4, searchVolume: 74500, changeRate: 8.9, updatedAt: new Date().toISOString() },
  { id: "k5", keyword: "제철음식", category: "계절", rank: 5, searchVolume: 68300, changeRate: 15.7, updatedAt: new Date().toISOString() },
  { id: "k6", keyword: "비건", category: "건강", rank: 6, searchVolume: 62100, changeRate: 22.3, updatedAt: new Date().toISOString() },
  { id: "k7", keyword: "브런치", category: "라이프스타일", rank: 7, searchVolume: 58900, changeRate: 1.2, updatedAt: new Date().toISOString() },
  { id: "k8", keyword: "야식", category: "배달", rank: 8, searchVolume: 54200, changeRate: -8.1, updatedAt: new Date().toISOString() },
  { id: "k9", keyword: "무한리필", category: "트렌드", rank: 9, searchVolume: 49800, changeRate: 4.5, updatedAt: new Date().toISOString() },
  { id: "k10", keyword: "저탄고지", category: "건강", rank: 10, searchVolume: 45600, changeRate: 18.4, updatedAt: new Date().toISOString() },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "a1",
    title: "혼밥 인구 500만 돌파… 1인 외식 시장 급성장",
    summary: "통계청 발표에 따르면 혼자 밥 먹는 인구가 처음으로 500만 명을 넘어섰다. 1인 가구 증가와 함께 혼밥 문화가 빠르게 확산되며 식당들도 1인 테이블 도입에 나서고 있다.",
    source: "조선일보",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=250&fit=crop",
    publishedAt: "2026-07-05T09:00:00Z",
    keywords: ["혼밥", "1인 가구", "외식"],
  },
  {
    id: "a2",
    title: "밀키트 시장 2조 돌파, 편리함이 승부수",
    summary: "코로나 이후 급성장한 밀키트 시장이 올해 2조 원을 돌파할 전망이다. 편의성과 신선도를 동시에 잡은 프리미엄 밀키트가 인기를 끌고 있다.",
    source: "한국경제",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=250&fit=crop",
    publishedAt: "2026-07-05T10:30:00Z",
    keywords: ["밀키트", "트렌드", "배달음식"],
  },
  {
    id: "a3",
    title: "비건 레스토랑 전국 1000곳 시대… 채식 열풍",
    summary: "전국 비건 전문 식당이 1000곳을 넘어서며 채식 열풍이 본격화되고 있다. MZ세대를 중심으로 건강과 환경을 함께 고려하는 식문화가 자리잡고 있다.",
    source: "중앙일보",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop",
    publishedAt: "2026-07-04T14:00:00Z",
    keywords: ["비건", "건강식", "채식"],
  },
  {
    id: "a4",
    title: "여름 제철 수산물 가격 동향… 삼치·전복 주목",
    summary: "7월 제철을 맞은 삼치와 전복의 가격이 작년 대비 안정세를 보이고 있다. 수산시장에서는 여름 제철 재료를 활용한 다양한 요리 레시피가 주목받고 있다.",
    source: "수산경제신문",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?w=400&h=250&fit=crop",
    publishedAt: "2026-07-06T08:00:00Z",
    keywords: ["제철음식", "수산물", "여름"],
  },
  {
    id: "a5",
    title: "배달앱 3사 수수료 인상 논란… 자영업자 반발",
    summary: "주요 배달앱들의 수수료 인상 발표 이후 자영업자들의 반발이 거세지고 있다. 전문가들은 배달 음식 가격 상승으로 이어질 수 있다고 경고한다.",
    source: "경향신문",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=400&h=250&fit=crop",
    publishedAt: "2026-07-06T11:00:00Z",
    keywords: ["배달음식", "배달앱", "자영업"],
  },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "혼밥의 정석",
    category: "한식",
    address: "서울 마포구 홍대입구역 2번 출구",
    rating: 4.8,
    reviewCount: 2341,
    priceRange: "보통",
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop",
    keywords: ["혼밥", "1인 식당"],
    tags: ["혼밥 특화", "조용한", "깔끔"],
  },
  {
    id: "r2",
    name: "그린테이블 비건",
    category: "채식",
    address: "서울 강남구 신사동",
    rating: 4.6,
    reviewCount: 1823,
    priceRange: "고급",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=250&fit=crop",
    keywords: ["비건", "건강식"],
    tags: ["완전채식", "유기농", "인스타감성"],
  },
  {
    id: "r3",
    name: "브런치 클럽 서울",
    category: "브런치",
    address: "서울 용산구 이태원",
    rating: 4.7,
    reviewCount: 3102,
    priceRange: "보통",
    imageUrl: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=250&fit=crop",
    keywords: ["브런치", "혼밥"],
    tags: ["주말 브런치", "에그베네딕트", "루프탑"],
  },
  {
    id: "r4",
    name: "제철밥상",
    category: "한식",
    address: "서울 종로구 인사동",
    rating: 4.9,
    reviewCount: 4567,
    priceRange: "보통",
    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=250&fit=crop",
    keywords: ["제철음식", "건강식"],
    tags: ["제철 식재료", "전통 한식", "계절 메뉴"],
  },
  {
    id: "r5",
    name: "무한고기집",
    category: "고기/구이",
    address: "서울 서초구 강남역",
    rating: 4.5,
    reviewCount: 5890,
    priceRange: "보통",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop",
    keywords: ["무한리필", "야식"],
    tags: ["무한리필", "고기뷔페", "회식 명소"],
  },
];

export const MOCK_INGREDIENTS: Ingredient[] = [
  {
    id: "i1",
    name: "삼치",
    season: "7월~8월",
    origin: "제주도",
    priceStatus: "보합",
    pricePerKg: 18000,
    description: "여름 제철 생선의 대표. 구이, 조림, 회로 즐길 수 있으며 DHA와 오메가3가 풍부하다.",
    imageUrl: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=200&fit=crop",
    keywords: ["제철음식", "건강식"],
    nutritionHighlight: "DHA·EPA 풍부, 두뇌 건강",
  },
  {
    id: "i2",
    name: "깻잎",
    season: "6월~9월",
    origin: "경남 합천",
    priceStatus: "하락",
    pricePerKg: 4200,
    description: "여름 한국 식탁의 필수 식재료. 쌈, 절임, 전으로 다양하게 활용. 강한 항산화 효과.",
    imageUrl: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=300&h=200&fit=crop",
    keywords: ["제철음식", "건강식", "혼밥"],
    nutritionHighlight: "비타민K·철분 풍부, 항산화",
  },
  {
    id: "i3",
    name: "대파",
    season: "연중",
    origin: "전남 진도",
    priceStatus: "상승",
    pricePerKg: 3800,
    description: "한식의 기본 재료. 최근 이상기후로 가격이 오름세. 조리시 단맛이 나며 살균 효과가 있다.",
    imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=200&fit=crop",
    keywords: ["건강식", "혼밥"],
    nutritionHighlight: "알리신 풍부, 면역력 강화",
  },
  {
    id: "i4",
    name: "두부",
    season: "연중",
    origin: "국내산",
    priceStatus: "보합",
    pricePerKg: 2500,
    description: "비건·저탄고지 식단의 핵심. 완전 단백질 공급원으로 다이어트와 근육 유지에 효과적.",
    imageUrl: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=300&h=200&fit=crop",
    keywords: ["비건", "건강식", "저탄고지"],
    nutritionHighlight: "식물성 단백질, 이소플라본",
  },
  {
    id: "i5",
    name: "전복",
    season: "7월~9월",
    origin: "완도",
    priceStatus: "하락",
    pricePerKg: 45000,
    description: "여름 보양식의 왕. 가격이 안정세를 보이며 접근성이 높아졌다. 죽, 구이, 회로 활용.",
    imageUrl: "https://images.unsplash.com/photo-1551218372-a8789b81b253?w=300&h=200&fit=crop",
    keywords: ["제철음식", "건강식"],
    nutritionHighlight: "타우린·아연 풍부, 피로 회복",
  },
];

function matchesKeyword<T extends { keywords: string[] }>(items: T[], keyword: string): T[] {
  if (!keyword.trim()) return [];
  return items.filter((item) =>
    item.keywords.some((k) => k.includes(keyword) || keyword.includes(k))
  );
}

export function getRelatedArticles(keyword: string): Article[] {
  return matchesKeyword(MOCK_ARTICLES, keyword);
}

export function getRelatedRestaurants(keyword: string): Restaurant[] {
  return matchesKeyword(MOCK_RESTAURANTS, keyword);
}

export function getRelatedIngredients(keyword: string): Ingredient[] {
  return matchesKeyword(MOCK_INGREDIENTS, keyword);
}
