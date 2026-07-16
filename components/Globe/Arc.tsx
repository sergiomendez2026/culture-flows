"use client";

import { useMemo, useState } from "react";
import { Line } from "@react-three/drei";
import { Flow } from "@/lib/types";
import { latLonToVec3, buildArcPoints } from "@/lib/geo";
import { getCityById } from "@/lib/queryFlows";
import { useFlowStore } from "@/store/useFlowStore";

const FLOW_COLORS: Record<Flow["flow_type"], string> = {
  migration: "#E8A94C",
  trade: "#4CC9E8",
  culture: "#9D7CE8",
};

const RADIUS = 2;

export default function Arc({ flow }: { flow: Flow }) {
  const origin = getCityById(flow.origin_city_id);
  const dest = getCityById(flow.dest_city_id);
  const hoveredFlowId = useFlowStore((s) => s.hoveredFlowId);
  const setHoveredFlowId = useFlowStore((s) => s.setHoveredFlowId);
  const [localHover, setLocalHover] = useState(false);

  const points = useMemo(() => {
    if (!origin || !dest) return [];
    const start = latLonToVec3(origin.lat, origin.lon, RADIUS);
    const end = latLonToVec3(dest.lat, dest.lon, RADIUS);
    return buildArcPoints(start, end, RADIUS, flow.weight);
  }, [origin, dest, flow.weight]);

  if (points.length === 0) return null;

  const isHovered = hoveredFlowId === flow.flow_id || localHover;

  return (
    <Line
      points={points}
      color={FLOW_COLORS[flow.flow_type]}
      lineWidth={isHovered ? Math.max(2, flow.weight / 2.5) : Math.max(1, flow.weight / 3.5)}
      transparent
      opacity={isHovered ? 1 : 0.55}
      onPointerOver={(e: any) => {
        e.stopPropagation();
        setLocalHover(true);
        setHoveredFlowId(flow.flow_id);
      }}
      onPointerOut={() => {
        setLocalHover(false);
        setHoveredFlowId(null);
      }}
    />
  );
}
