export type FlowType = "migration" | "trade" | "culture";

export interface City {
  city_id: string; // "c001"
  name: string;
  country: string;
  lat: number;
  lon: number;
  population: number; // millions
}

export interface Flow {
  flow_id: string; // "f001"
  origin_city_id: string;
  dest_city_id: string;
  flow_type: FlowType;
  weight: number; // 1-10, drives arc thickness/height + line width
  label: string; // short human description
}

export interface FlowFilters {
  types: Set<FlowType>;
  minWeight: number;
  searchCityId: string | null;
}
