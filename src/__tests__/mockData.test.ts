import { describe, it, expect } from "vitest";
import {
  getRelatedArticles,
  getRelatedRestaurants,
  getRelatedIngredients,
  MOCK_KEYWORDS,
} from "@/data/mockData";

describe("getRelated* — 키워드 매칭 로직", () => {
  describe("엣지 케이스: 빈/공백 키워드", () => {
    it("빈 문자열이면 빈 배열을 반환한다", () => {
      expect(getRelatedArticles("")).toEqual([]);
      expect(getRelatedRestaurants("")).toEqual([]);
      expect(getRelatedIngredients("")).toEqual([]);
    });

    it("공백만 있는 문자열이면 빈 배열을 반환한다", () => {
      expect(getRelatedArticles("   ")).toEqual([]);
      expect(getRelatedRestaurants("   ")).toEqual([]);
      expect(getRelatedIngredients("   ")).toEqual([]);
    });
  });

  describe("정상 매칭", () => {
    it("'혼밥' 키워드로 관련 기사를 찾는다", () => {
      const results = getRelatedArticles("혼밥");
      expect(results.length).toBeGreaterThan(0);
      results.forEach((a) =>
        expect(a.keywords.some((k) => k.includes("혼밥") || "혼밥".includes(k))).toBe(true)
      );
    });

    it("'비건' 키워드로 관련 식당을 찾는다", () => {
      const results = getRelatedRestaurants("비건");
      expect(results.length).toBeGreaterThan(0);
    });

    it("'제철음식' 키워드로 관련 식재료를 찾는다", () => {
      const results = getRelatedIngredients("제철음식");
      expect(results.length).toBeGreaterThan(0);
    });

    it("존재하지 않는 키워드는 빈 배열을 반환한다", () => {
      expect(getRelatedArticles("존재하지않는키워드xyz")).toEqual([]);
    });
  });

  describe("MOCK_KEYWORDS 데이터 무결성", () => {
    it("10개의 키워드가 있다", () => {
      expect(MOCK_KEYWORDS).toHaveLength(10);
    });

    it("rank가 1부터 10까지 중복 없이 순서대로 있다", () => {
      const ranks = MOCK_KEYWORDS.map((k) => k.rank).sort((a, b) => a - b);
      expect(ranks).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it("searchVolume이 모두 양수다", () => {
      MOCK_KEYWORDS.forEach((k) => expect(k.searchVolume).toBeGreaterThan(0));
    });
  });
});
