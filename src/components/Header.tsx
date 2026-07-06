interface Props {
  lastUpdated: string;
}

export default function Header({ lastUpdated }: Props) {
  const date = new Date(lastUpdated).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  return (
    <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-lg">
          🍴
        </div>
        <div>
          <h1 className="font-black text-white text-lg leading-none">외식트렌드</h1>
          <p className="text-[11px] text-zinc-500 leading-none mt-0.5">Food Trend Dashboard</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-xs text-zinc-400">매일 오전 6시 업데이트</span>
        </div>
        <div className="text-xs text-zinc-500 hidden sm:block">{date}</div>
      </div>
    </header>
  );
}
