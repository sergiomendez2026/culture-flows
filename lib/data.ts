import { City, Flow } from "./types";

// Sample dataset. Replace with parsed output from your Cities/Flows Excel
// sheets — the shape (city_id/flow_id + flow_type) is designed to match
// what a Python ETL step would emit.
export const cities: City[] = [
  { city_id: "c001", name: "New York", country: "USA", lat: 40.7128, lon: -74.006, population: 8.4 },
  { city_id: "c002", name: "London", country: "UK", lat: 51.5074, lon: -0.1278, population: 9.0 },
  { city_id: "c003", name: "Lagos", country: "Nigeria", lat: 6.5244, lon: 3.3792, population: 15.4 },
  { city_id: "c004", name: "São Paulo", country: "Brazil", lat: -23.5505, lon: -46.6333, population: 12.3 },
  { city_id: "c005", name: "Mumbai", country: "India", lat: 19.076, lon: 72.8777, population: 20.4 },
  { city_id: "c006", name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, population: 13.9 },
  { city_id: "c007", name: "Dubai", country: "UAE", lat: 25.2048, lon: 55.2708, population: 3.6 },
  { city_id: "c008", name: "Seoul", country: "South Korea", lat: 37.5665, lon: 126.978, population: 9.7 },
  { city_id: "c009", name: "Mexico City", country: "Mexico", lat: 19.4326, lon: -99.1332, population: 9.2 },
  { city_id: "c010", name: "Berlin", country: "Germany", lat: 52.52, lon: 13.405, population: 3.7 },
  { city_id: "c011", name: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, population: 4.4 },
  { city_id: "c012", name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198, population: 5.9 },
  { city_id: "c013", name: "Buenos Aires", country: "Argentina", lat: -34.6037, lon: -58.3816, population: 15.2 },
  { city_id: "c014", name: "Guayaquil", country: "Ecuador", lat: -2.1894, lon: -79.8891, population: 2.7 },
  { city_id: "c015", name: "Istanbul", country: "Türkiye", lat: 41.0082, lon: 28.9784, population: 15.5 },
  { city_id: "c016", name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093, population: 5.3 },
  { city_id: "c017", name: "Los Angeles", country: "USA", lat: 34.0522, lon: -118.2437, population: 4.0 },
  { city_id: "c018", name: "Shanghai", country: "China", lat: 31.2304, lon: 121.4737, population: 24.9 },
];

export const flows: Flow[] = [
  { flow_id: "f001", origin_city_id: "c003", dest_city_id: "c002", flow_type: "migration", weight: 8, label: "Nigerian diaspora growth in the UK" },
  { flow_id: "f002", origin_city_id: "c005", dest_city_id: "c007", flow_type: "migration", weight: 9, label: "Labor migration to the Gulf" },
  { flow_id: "f003", origin_city_id: "c009", dest_city_id: "c017", flow_type: "migration", weight: 7, label: "Cross-border family migration" },
  { flow_id: "f004", origin_city_id: "c014", dest_city_id: "c001", flow_type: "migration", weight: 6, label: "Ecuadorian community in NYC" },
  { flow_id: "f005", origin_city_id: "c015", dest_city_id: "c010", flow_type: "migration", weight: 8, label: "Turkish-German historic ties" },
  { flow_id: "f006", origin_city_id: "c013", dest_city_id: "c002", flow_type: "migration", weight: 5, label: "Argentine professionals abroad" },
  { flow_id: "f007", origin_city_id: "c011", dest_city_id: "c007", flow_type: "migration", weight: 4, label: "East African labor mobility" },

  { flow_id: "f008", origin_city_id: "c018", dest_city_id: "c001", flow_type: "trade", weight: 10, label: "Manufactured goods, container trade" },
  { flow_id: "f009", origin_city_id: "c012", dest_city_id: "c007", flow_type: "trade", weight: 7, label: "Re-export & logistics hub link" },
  { flow_id: "f010", origin_city_id: "c004", dest_city_id: "c002", flow_type: "trade", weight: 6, label: "Agricultural commodities" },
  { flow_id: "f011", origin_city_id: "c006", dest_city_id: "c017", flow_type: "trade", weight: 8, label: "Electronics & automotive exports" },
  { flow_id: "f012", origin_city_id: "c008", dest_city_id: "c018", flow_type: "trade", weight: 7, label: "Semiconductor supply chain" },
  { flow_id: "f013", origin_city_id: "c014", dest_city_id: "c001", flow_type: "trade", weight: 5, label: "Banana & seafood exports" },
  { flow_id: "f014", origin_city_id: "c010", dest_city_id: "c018", flow_type: "trade", weight: 6, label: "Industrial machinery" },
  { flow_id: "f015", origin_city_id: "c007", dest_city_id: "c012", flow_type: "trade", weight: 5, label: "Energy & finance corridor" },

  { flow_id: "f016", origin_city_id: "c006", dest_city_id: "c008", flow_type: "culture", weight: 6, label: "Pop culture & media exchange" },
  { flow_id: "f017", origin_city_id: "c001", dest_city_id: "c002", flow_type: "culture", weight: 7, label: "Film, fashion, publishing ties" },
  { flow_id: "f018", origin_city_id: "c004", dest_city_id: "c013", flow_type: "culture", weight: 5, label: "Music & football fandom" },
  { flow_id: "f019", origin_city_id: "c014", dest_city_id: "c009", flow_type: "culture", weight: 4, label: "Shared Latin American media" },
  { flow_id: "f020", origin_city_id: "c015", dest_city_id: "c007", flow_type: "culture", weight: 5, label: "Regional media & tourism" },
  { flow_id: "f021", origin_city_id: "c016", dest_city_id: "c012", flow_type: "culture", weight: 4, label: "Design & culinary exchange" },
  { flow_id: "f022", origin_city_id: "c003", dest_city_id: "c001", flow_type: "culture", weight: 6, label: "Afrobeats global rise" },
  { flow_id: "f023", origin_city_id: "c008", dest_city_id: "c001", flow_type: "culture", weight: 7, label: "K-culture international reach" },
  { flow_id: "f024", origin_city_id: "c002", dest_city_id: "c018", flow_type: "culture", weight: 3, label: "Art & academic exchange" },
];
