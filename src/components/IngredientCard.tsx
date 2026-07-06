import type { Ingredient } from "@/types";

interface Props {
  ingredient: Ingredient;
}

const PRICE_STATUS_STYLE = {
  하락: { color: "text-blue-400", icon: "↓", bg: "bg-blue-500/10" },
  보합: { color: "text-zinc-400", icon: "→", bg: "bg-zinc-500/10" },
  상승: { color: "text-red-400", icon: "↑", bg: "bg-red-500/10" },
};

export default function IngredientCard({ ingredient }: Props) {
  const style = PRICE_STATUS_STYLE[ingredient.priceStatus];

  return (
    <div className="flex gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors border border-white/5">
      <img
        src={ingredient.imageUrl}
        alt={ingredient.name}
        className="w-16 h-16 object-cover rounded-lg shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-bold text-zinc-100">{ingredient.name}</p>
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${style.bg} ${style.color}`}>
            {style.icon} {ingredient.priceStatus}
          </span>
        </div>

        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-2">{ingredient.description}</p>

        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-zinc-400">
            <span className="text-zinc-600">제철</span> {ingredient.season}
          </span>
          <span className="text-xs text-zinc-400">
            <span className="text-zinc-600">원산지</span> {ingredient.origin}
          </span>
          <span className="text-xs font-semibold text-amber-400">
            kg당 {ingredient.pricePerKg.toLocaleString()}원
          </span>
        </div>

        <p className="text-[11px] text-emerald-400/80 mt-1">
          💊 {ingredient.nutritionHighlight}
        </p>
      </div>
    </div>
  );
}
