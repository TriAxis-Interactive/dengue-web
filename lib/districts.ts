import type { Province } from "@/types";
import type { OpenApiDistrictCode } from "@/types/openapi";

export interface DistrictMeta {
  code: OpenApiDistrictCode;
  name: string;
  province: Province;
  lat: number;
  lng: number;
  population: number;
}

/** Admin districts (25) aligned to dengue-shared constants/districts.json. */
export const DISTRICT_META: DistrictMeta[] = [
  { code: "COL", name: "Colombo", province: "Western", lat: 6.9271, lng: 79.8612, population: 2374000 },
  { code: "GAM", name: "Gampaha", province: "Western", lat: 7.084, lng: 80.0098, population: 2438000 },
  { code: "KAL", name: "Kalutara", province: "Western", lat: 6.5854, lng: 79.9607, population: 1305000 },
  { code: "KAN", name: "Kandy", province: "Central", lat: 7.2906, lng: 80.6337, population: 1460000 },
  { code: "MAT", name: "Matale", province: "Central", lat: 7.4675, lng: 80.6234, population: 520000 },
  { code: "NUE", name: "Nuwara Eliya", province: "Central", lat: 6.9497, lng: 80.7891, population: 760000 },
  { code: "GAL", name: "Galle", province: "Southern", lat: 6.0535, lng: 80.221, population: 1130000 },
  { code: "MTR", name: "Matara", province: "Southern", lat: 5.9549, lng: 80.555, population: 870000 },
  { code: "HAM", name: "Hambantota", province: "Southern", lat: 6.1241, lng: 81.1185, population: 650000 },
  { code: "JAF", name: "Jaffna", province: "Northern", lat: 9.6615, lng: 80.0255, population: 620000 },
  { code: "KIL", name: "Kilinochchi", province: "Northern", lat: 9.3803, lng: 80.377, population: 140000 },
  { code: "MAN", name: "Mannar", province: "Northern", lat: 8.981, lng: 79.9044, population: 110000 },
  { code: "VAV", name: "Vavuniya", province: "Northern", lat: 8.7542, lng: 80.4982, population: 190000 },
  { code: "MUL", name: "Mullaitivu", province: "Northern", lat: 9.2671, lng: 80.8142, population: 100000 },
  { code: "BAT", name: "Batticaloa", province: "Eastern", lat: 7.7301, lng: 81.6747, population: 570000 },
  { code: "AMP", name: "Ampara", province: "Eastern", lat: 7.2975, lng: 81.682, population: 720000 },
  { code: "TRI", name: "Trincomalee", province: "Eastern", lat: 8.5874, lng: 81.2152, population: 420000 },
  { code: "KUR", name: "Kurunegala", province: "North Western", lat: 7.4863, lng: 80.3623, population: 1700000 },
  { code: "PUT", name: "Puttalam", province: "North Western", lat: 8.0408, lng: 79.8394, population: 820000 },
  { code: "ANU", name: "Anuradhapura", province: "North Central", lat: 8.3114, lng: 80.4037, population: 930000 },
  { code: "POL", name: "Polonnaruwa", province: "North Central", lat: 7.9403, lng: 81.0188, population: 440000 },
  { code: "BAD", name: "Badulla", province: "Uva", lat: 6.9934, lng: 81.055, population: 880000 },
  { code: "MON", name: "Monaragala", province: "Uva", lat: 6.8726, lng: 81.3507, population: 500000 },
  { code: "RAT", name: "Ratnapura", province: "Sabaragamuwa", lat: 6.7056, lng: 80.3847, population: 1160000 },
  { code: "KEG", name: "Kegalle", province: "Sabaragamuwa", lat: 7.2513, lng: 80.3464, population: 880000 },
];

export const DISTRICT_BY_CODE: Record<OpenApiDistrictCode, DistrictMeta> = Object.fromEntries(
  DISTRICT_META.map((d) => [d.code, d])
) as Record<OpenApiDistrictCode, DistrictMeta>;
