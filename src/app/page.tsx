import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="h-full flex flex-col bg-[#0d0d0f]">
      <Header lastUpdated={new Date().toISOString()} />
      <main className="flex-1 overflow-hidden">
        <Dashboard />
      </main>
    </div>
  );
}
