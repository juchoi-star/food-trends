"use client";

import type { TrendKeyword } from "@/types";
import { getRelatedArticles, getRelatedIngredients, getRelatedRestaurants } from "@/data/mockData";
import ArticleCard from "./ArticleCard";
import RestaurantCard from "./RestaurantCard";
import IngredientCard from "./IngredientCard";

interface Props {
  keyword: TrendKeyword | null;
}

export default function ContentPanel({ keyword }: Props) {
  if (!keyword) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-zinc-500 text-sm">왼쪽에서 키워드를 선택하세요</p>
        </div>
      </div>
    );
  }

  const articles = getRelatedArticles(keyword.keyword);
  const restaurants = getRelatedRestaurants(keyword.keyword);
  const ingredients = getRelatedIngredients(keyword.keyword);

  return (
    <div className="flex-1 min-w-0 overflow-y-auto">
      {/* Keyword header */}
      <div className="mb-6">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h2 className="text-3xl font-black text-white">
            <span className="text-amber-400">#{keyword.keyword}</span>
          </h2>
          <span className="text-zinc-500 text-sm">검색량 {keyword.searchVolume.toLocaleString()}회</span>
        </div>
        <div className="w-16 h-1 bg-amber-500 rounded mt-2" />
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {/* Articles */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-3 flex items-center gap-2">
            <span className="text-base">📰</span> 관련 기사
          </h3>
          {articles.length > 0 ? (
            <div className="divide-y divide-white/5">
              {articles.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          ) : (
            <p className="text-zinc-600 text-sm py-4">관련 기사가 없습니다.</p>
          )}
        </section>

        {/* Restaurants */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-3 flex items-center gap-2">
            <span className="text-base">🏪</span> 추천 식당
          </h3>
          {restaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {restaurants.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          ) : (
            <p className="text-zinc-600 text-sm py-4">관련 식당이 없습니다.</p>
          )}
        </section>

        {/* Ingredients */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-3 flex items-center gap-2">
            <span className="text-base">🥬</span> 관련 식재료
          </h3>
          {ingredients.length > 0 ? (
            <div className="space-y-2">
              {ingredients.map((i) => (
                <IngredientCard key={i.id} ingredient={i} />
              ))}
            </div>
          ) : (
            <p className="text-zinc-600 text-sm py-4">관련 식재료가 없습니다.</p>
          )}
        </section>
      </div>
    </div>
  );
}
