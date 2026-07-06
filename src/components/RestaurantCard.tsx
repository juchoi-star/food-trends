import type { Restaurant } from "@/types";

interface Props {
  restaurant: Restaurant;
}

const PRICE_LABEL = { 저렴: "₩", 보통: "₩₩", 고급: "₩₩₩" };

export default function RestaurantCard({ restaurant }: Props) {
  const stars = "★".repeat(Math.round(restaurant.rating)) + "☆".repeat(5 - Math.round(restaurant.rating));

  return (
    <div className="rounded-xl overflow-hidden bg-white/5 hover:bg-white/8 transition-colors border border-white/5">
      <img
        src={restaurant.imageUrl}
        alt={restaurant.name}
        className="w-full h-28 object-cover"
      />
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="font-bold text-zinc-100 text-sm">{restaurant.name}</p>
          <span className="text-xs text-zinc-400 shrink-0">{PRICE_LABEL[restaurant.priceRange]}</span>
        </div>
        <p className="text-xs text-zinc-500 mt-0.5">{restaurant.category} · {restaurant.address}</p>

        <div className="flex items-center gap-1.5 mt-2">
          <span className="text-amber-400 text-xs tracking-tight">{stars}</span>
          <span className="text-xs font-semibold text-zinc-300">{restaurant.rating}</span>
          <span className="text-xs text-zinc-600">({restaurant.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex flex-wrap gap-1 mt-2">
          {restaurant.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-white/10 text-zinc-400 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
