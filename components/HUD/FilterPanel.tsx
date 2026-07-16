"use client";

import { FlowType } from "@/lib/types";
import { useFlowStore } from "@/store/useFlowStore";
import { cities } from "@/lib/data";

const TYPE_META: Record<FlowType, { label: string; color: string }> = {
  migration: { label: "Migration", color: "#E8A94C" },
  trade: { label: "Trade", color: "#4CC9E8" },
  culture: { label: "Culture", color: "#9D7CE8" },
};

export default function FilterPanel() {
  const activeTypes = useFlowStore((s) => s.activeTypes);
  const toggleType = useFlowStore((s) => s.toggleType);
  const minWeight = useFlowStore((s) => s.minWeight);
  const setMinWeight = useFlowStore((s) => s.setMinWeight);
  const searchCityId = useFlowStore((s) => s.searchCityId);
  const setSearchCityId = useFlowStore((s) => s.setSearchCityId);

  return (
    <div className="hud-scroll pointer-events-auto w-64 rounded-lg border border-void-line bg-void-panel/90 p-4 backdrop-blur-sm">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-bone-dim">
        Flow type
      </p>
      <div className="mb-4 flex flex-col gap-2">
        {(Object.keys(TYPE_META) as FlowType[]).map((type) => {
          const meta = TYPE_META[type];
          const isActive = activeTypes.has(type);
          return (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`flex items-center gap-2 rounded border px-2 py-1.5 text-left font-body text-xs transition-opacity ${
                isActive
                  ? "border-void-line bg-white/5 opacity-100"
                  : "border-transparent opacity-40"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: meta.color }}
              />
              {meta.label}
            </button>
          );
        })}
      </div>

      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-bone-dim">
        Min. intensity — {minWeight}
      </p>
      <input
        type="range"
        min={1}
        max={10}
        value={minWeight}
        onChange={(e) => setMinWeight(Number(e.target.value))}
        className="mb-4 w-full accent-[#E8A94C]"
      />

      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-bone-dim">
        Focus city
      </p>
      <select
        value={searchCityId ?? ""}
        onChange={(e) => setSearchCityId(e.target.value || null)}
        className="w-full rounded border border-void-line bg-void-deep px-2 py-1.5 font-body text-xs text-bone"
      >
        <option value="">All cities</option>
        {cities.map((c) => (
          <option key={c.city_id} value={c.city_id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
