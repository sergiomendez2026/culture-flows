"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { cities } from "@/lib/data";
import { queryFlows } from "@/lib/queryFlows";
import { useFlowStore } from "@/store/useFlowStore";
import Arc from "./Arc";
import CityPoint from "./CityPoint";

const RADIUS = 2;

function RotatingGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035;
    }
  });
  return <group ref={groupRef}>{children}</group>;
}

function EarthSphere() {
  return (
    <mesh>
      <sphereGeometry args={[RADIUS, 48, 48]} />
      <meshStandardMaterial
        color="#0F1522"
        emissive="#0A0E14"
        roughness={0.9}
        metalness={0.1}
        transparent
        opacity={0.98}
      />
    </mesh>
  );
}

function EarthWireframe() {
  return (
    <mesh>
      <sphereGeometry args={[RADIUS * 1.001, 32, 32]} />
      <meshBasicMaterial color="#1D2432" wireframe transparent opacity={0.35} />
    </mesh>
  );
}

export default function GlobeScene() {
  const activeTypes = useFlowStore((s) => s.activeTypes);
  const minWeight = useFlowStore((s) => s.minWeight);
  const searchCityId = useFlowStore((s) => s.searchCityId);

  const visibleFlows = useMemo(
    () => queryFlows({ types: activeTypes, minWeight, searchCityId }),
    [activeTypes, minWeight, searchCityId]
  );

  return (
    <Canvas
      camera={{ position: [0, 0.6, 5.2], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#0A0E14"]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 3, 5]} intensity={1.1} color="#E8E6E1" />
      <Stars radius={60} depth={30} count={2500} factor={1.5} fade speed={0.4} />

      <RotatingGroup>
        <EarthSphere />
        <EarthWireframe />
        {cities.map((city) => (
          <CityPoint key={city.city_id} city={city} />
        ))}
        {visibleFlows.map((flow) => (
          <Arc key={flow.flow_id} flow={flow} />
        ))}
      </RotatingGroup>

      <OrbitControls
        enablePan={false}
        minDistance={3.2}
        maxDistance={9}
        autoRotate={false}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
