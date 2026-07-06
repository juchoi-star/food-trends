"use client";

import { useState } from "react";
import type { TrendKeyword } from "@/types";
import { MOCK_KEYWORDS } from "@/data/mockData";
import KeywordRanking from "./KeywordRanking";
import ContentPanel from "./ContentPanel";

export default function Dashboard() {
  const [selected, setSelected] = useState<TrendKeyword | null>(MOCK_KEYWORDS[0]);

  return (
    <div className="flex gap-6 p-6 h-full overflow-hidden">
      <KeywordRanking keywords={MOCK_KEYWORDS} selected={selected} onSelect={setSelected} />
      <div className="w-px bg-white/10 shrink-0" />
      <ContentPanel keyword={selected} />
    </div>
  );
}
