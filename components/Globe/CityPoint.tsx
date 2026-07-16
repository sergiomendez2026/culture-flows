"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import { City } from "@/lib/types";
import { latLonToVec3 } from "@/lib/geo";
import { useFlowStore } from "@/store/useFlowStore";

const RADIUS = 2;

export default function CityPoint({ city }: { city: City }) {
  const [hovered, setHovered] = useState(false);
  const setSearchCityId = useFlowStore((s) => s.setSearchCityId);
  const searchCityId = useFlowStore((s) => s.searchCityId);
  const position = latLonToVec3(city.lat, city.lon, RADIUS);
  const isSelected = searchCityId === city.city_id;

  return (
    <group position={position}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          setSearchCityId(isSelected ? null : city.city_id);
        }}
      >
        <sphereGeometry args={[isSelected ? 0.022 : 0.015, 12, 12]} />
        <meshBasicMaterial color={isSelected ? "#E8E6E1" : "#6B7280"} />
      </mesh>
      {(hovered || isSelected) && (
        <Html distanceFactor={6} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded border border-void-line bg-void-panel/95 px-2 py-1 font-mono text-[10px] text-bone shadow-lg">
            {city.name}
            <span className="text-bone-dim"> · {city.country}</span>
          </div>
        </Html>
      )}
    </group>
  );
}
