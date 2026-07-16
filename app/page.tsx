import Globe from "@/components/Globe/Globe";
import FilterPanel from "@/components/HUD/FilterPanel";
import StatsBar from "@/components/HUD/StatsBar";

export default function Home() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-void">
      <Globe />

      {/* Header */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-start justify-between p-6">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight text-bone">
            Culture Flows
          </h1>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-bone-dim">
            Global exchange, mapped
          </p>
        </div>
        <StatsBar />
      </div>

      {/* Filter panel */}
      <div className="absolute bottom-6 left-6 top-24">
        <FilterPanel />
      </div>

      {/* Legend / footer note */}
      <div className="pointer-events-none absolute bottom-6 right-6 max-w-xs text-right font-mono text-[10px] text-bone-dim">
        Drag to rotate · scroll to zoom · click a city to focus
      </div>
    </main>
  );
}
