"use client";

import { useMemo } from "react";
import { cities } from "@/lib/data";
import { queryFlows, citiesInFlows } from "@/lib/queryFlows";
import { useFlowStore } from "@/store/useFlowStore";

export default function StatsBar() {
  const activeTypes = useFlowStore((s) => s.activeTypes);
  const minWeight = useFlowStore((s) => s.minWeight);
  const searchCityId = useFlowStore((s) => s.searchCityId);

  const visibleFlows = useMemo(
    () => queryFlows({ types: activeTypes, minWeight, searchCityId }),
    [activeTypes, minWeight, searchCityId]
  );
  const visibleCities = useMemo(() => citiesInFlows(visibleFlows), [visibleFlows]);

  return (
    <div className="pointer-events-none flex gap-6 font-mono text-[11px] text-bone-dim">
      <span>
        <span className="text-bone">{visibleFlows.length}</span> flows
      </span>
      <span>
        <span className="text-bone">{visibleCities.length}</span> / {cities.length} cities active
      </span>
    </div>
  );
}
