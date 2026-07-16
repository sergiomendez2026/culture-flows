import { create } from "zustand";
import { FlowType } from "@/lib/types";

interface FlowStoreState {
  activeTypes: Set<FlowType>;
  minWeight: number;
  searchCityId: string | null;
  hoveredFlowId: string | null;
  toggleType: (type: FlowType) => void;
  setMinWeight: (weight: number) => void;
  setSearchCityId: (id: string | null) => void;
  setHoveredFlowId: (id: string | null) => void;
}

export const useFlowStore = create<FlowStoreState>((set) => ({
  activeTypes: new Set<FlowType>(["migration", "trade", "culture"]),
  minWeight: 1,
  searchCityId: null,
  hoveredFlowId: null,
  toggleType: (type) =>
    set((state) => {
      const next = new Set(state.activeTypes);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return { activeTypes: next };
    }),
  setMinWeight: (weight) => set({ minWeight: weight }),
  setSearchCityId: (id) => set({ searchCityId: id }),
  setHoveredFlowId: (id) => set({ hoveredFlowId: id }),
}));
