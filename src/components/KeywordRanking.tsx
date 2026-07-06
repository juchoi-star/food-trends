"use client";

import type { TrendKeyword } from "@/types";

interface Props {
  keywords: TrendKeyword[];
  selected: TrendKeyword | null;
  onSelect: (k: TrendKeyword) => void;
}

const CATEGORY_COLOR: Record<string, string> = {
  트렌드: "bg-orange-500/20 text-orange-300",
  건강: "bg-emerald-500/20 text-emerald-300",
  배달: "bg-blue-500/20 text-blue-300",
  계절: "bg-yellow-500/20 text-yellow-300",
  라이프스타일: "bg-purple-500/20 text-purple-300",
};

export default function KeywordRanking({ keywords, selected, onSelect }: Props) {
  return (
    <aside className="w-72 shrink-0 flex flex-col gap-1">
      <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3 font-medium">
        실시간 검색 키워드
      </p>
      {keywords.map((kw) => {
        const isSelected = selected?.id === kw.id;
        const isUp = kw.changeRate > 0;
        return (
          <button
            key={kw.id}
            onClick={() => onSelect(kw)}
            className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left
              ${isSelected
                ? "bg-amber-500/15 border border-amber-500/40"
                : "hover:bg-white/5 border border-transparent"
              }`}
          >
            {/* Rank */}
            <span
              className={`w-7 text-center font-black text-sm shrink-0
                ${kw.rank <= 3 ? "text-amber-400" : "text-zinc-600"}`}
            >
              {kw.rank}
            </span>

            {/* Keyword + category */}
            <div className="flex-1 min-w-0">
              <p className={`font-semibold truncate ${isSelected ? "text-amber-300" : "text-zinc-200 group-hover:text-white"}`}>
                {kw.keyword}
              </p>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${CATEGORY_COLOR[kw.category]}`}>
                {kw.category}
              </span>
            </div>

            {/* Change indicator */}
            <div className="shrink-0 text-right">
              <p className={`text-xs font-bold ${isUp ? "text-emerald-400" : "text-red-400"}`}>
                {isUp ? "▲" : "▼"} {Math.abs(kw.changeRate).toFixed(1)}%
              </p>
              <p className="text-[10px] text-zinc-600">
                {kw.searchVolume >= 10000
                  ? `${(kw.searchVolume / 10000).toFixed(1)}만`
                  : `${kw.searchVolume.toLocaleString()}`}
              </p>
            </div>
          </button>
        );
      })}
    </aside>
  );
}
