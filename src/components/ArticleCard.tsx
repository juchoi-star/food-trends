import type { Article } from "@/types";

interface Props {
  article: Article;
}

export default function ArticleCard({ article }: Props) {
  const date = new Date(article.publishedAt).toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
    >
      <img
        src={article.imageUrl}
        alt={article.title}
        className="w-20 h-16 object-cover rounded-lg shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-zinc-200 group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
          {article.title}
        </p>
        <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{article.summary}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[11px] text-zinc-600 font-medium">{article.source}</span>
          <span className="text-zinc-700">·</span>
          <span className="text-[11px] text-zinc-600">{date}</span>
        </div>
      </div>
    </a>
  );
}
