/** OpenAPI v0.1.0 forecast shapes (dengue-shared tag). */

export type OpenApiRiskLevel = "low" | "moderate" | "high" | "very_high";

export type OpenApiDistrictCode =
  | "COL"
  | "GAM"
  | "KAL"
  | "KAN"
  | "MAT"
  | "NUE"
  | "GAL"
  | "MTR"
  | "HAM"
  | "JAF"
  | "KIL"
  | "MAN"
  | "VAV"
  | "MUL"
  | "BAT"
  | "AMP"
  | "TRI"
  | "KUR"
  | "PUT"
  | "ANU"
  | "POL"
  | "BAD"
  | "MON"
  | "RAT"
  | "KEG";

export interface OpenApiForecast {
  districtCode: OpenApiDistrictCode;
  horizonDays: number;
  riskLevel: OpenApiRiskLevel;
  predictedIncidence: number;
  predictedDeaths?: number | null;
  confidenceLow?: number | null;
  confidenceHigh?: number | null;
  modelVersion: string;
  generatedAt: string;
}

export interface OpenApiPagination {
  page: number;
  pageSize: number;
  total: number;
}

export interface OpenApiForecastListResponse {
  items: OpenApiForecast[];
  pagination: OpenApiPagination;
}
