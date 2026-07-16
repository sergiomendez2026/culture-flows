import { cities, flows } from "./data";
import { City, Flow, FlowFilters } from "./types";

let cityIndex: Map<string, City> | null = null;

export function getCityIndex(): Map<string, City> {
  if (!cityIndex) {
    cityIndex = new Map(cities.map((c) => [c.city_id, c]));
  }
  return cityIndex;
}

export function getCityById(id: string): City | undefined {
  return getCityIndex().get(id);
}

/**
 * Applies all active filters with AND logic: a flow must match the type
 * filter AND the weight threshold AND (if set) touch the searched city.
 */
export function queryFlows(filters: FlowFilters): Flow[] {
  return flows.filter((f) => {
    if (!filters.types.has(f.flow_type)) return false;
    if (f.weight < filters.minWeight) return false;
    if (
      filters.searchCityId &&
      f.origin_city_id !== filters.searchCityId &&
      f.dest_city_id !== filters.searchCityId
    ) {
      return false;
    }
    return true;
  });
}

export function citiesInFlows(flowList: Flow[]): City[] {
  const ids = new Set<string>();
  flowList.forEach((f) => {
    ids.add(f.origin_city_id);
    ids.add(f.dest_city_id);
  });
  const index = getCityIndex();
  return Array.from(ids)
    .map((id) => index.get(id))
    .filter((c): c is City => Boolean(c));
}
