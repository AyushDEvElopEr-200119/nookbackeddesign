// Small local dataset for address autocomplete (frontend-only, no geocoding API).
export type Place = { name: string; sub: string; city: string; country: string; postcode?: string; lat: number; lon: number; zoom: number };

export const PLACES: Place[] = [
  { name: "India", sub: "", city: "", country: "India", lat: 21.0, lon: 78.0, zoom: 4 },
  { name: "Indianapolis", sub: "IN, USA", city: "Indianapolis", country: "United States", lat: 39.7684, lon: -86.1581, zoom: 11 },
  { name: "Indiana", sub: "USA", city: "", country: "United States", lat: 40.2672, lon: -86.1349, zoom: 7 },
  { name: "India Gate", sub: "New Delhi, Delhi, India", city: "New Delhi", country: "India", postcode: "110001", lat: 28.6129, lon: 77.2295, zoom: 15 },
  { name: "Indianapolis International Airport (IND)", sub: "Indianapolis, IN, USA", city: "Indianapolis", country: "United States", lat: 39.7173, lon: -86.2944, zoom: 13 },
  { name: "Bangalore", sub: "Karnataka, India", city: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, zoom: 11 },
  { name: "Bellandur", sub: "Bengaluru, Karnataka, India", city: "Bengaluru", country: "India", postcode: "560103", lat: 12.9259, lon: 77.6762, zoom: 14 },
  { name: "Koramangala", sub: "Bengaluru, Karnataka, India", city: "Bengaluru", country: "India", postcode: "560034", lat: 12.9352, lon: 77.6245, zoom: 14 },
  { name: "Indiranagar", sub: "Bengaluru, Karnataka, India", city: "Bengaluru", country: "India", postcode: "560038", lat: 12.9784, lon: 77.6408, zoom: 14 },
  { name: "Mumbai", sub: "Maharashtra, India", city: "Mumbai", country: "India", lat: 19.076, lon: 72.8777, zoom: 11 },
  { name: "Goa", sub: "India", city: "Panaji", country: "India", lat: 15.2993, lon: 74.124, zoom: 9 },
  { name: "Hyderabad", sub: "Telangana, India", city: "Hyderabad", country: "India", lat: 17.385, lon: 78.4867, zoom: 11 },
  { name: "Chennai", sub: "Tamil Nadu, India", city: "Chennai", country: "India", lat: 13.0827, lon: 80.2707, zoom: 11 },
  { name: "Jaipur", sub: "Rajasthan, India", city: "Jaipur", country: "India", lat: 26.9124, lon: 75.7873, zoom: 11 },
  { name: "London", sub: "United Kingdom", city: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278, zoom: 11 },
  { name: "Dubai", sub: "United Arab Emirates", city: "Dubai", country: "United Arab Emirates", lat: 25.2048, lon: 55.2708, zoom: 11 },
];

export const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Sri Lanka", "Nepal", "Thailand", "Singapore"];

export function mapEmbedUrl(lat: number, lon: number, zoom: number, marker = true) {
  const span = 360 / Math.pow(2, zoom);
  const bbox = [lon - span, lat - span / 2, lon + span, lat + span / 2].map((n) => n.toFixed(4)).join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${marker ? `&marker=${lat},${lon}` : ""}`;
}
