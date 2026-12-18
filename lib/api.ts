import type {
  Alert,
  AlertFilters,
  BreedingArea,
  CitizenReport,
  DashboardSummary,
  DistrictForecast,
  ReportFilters,
  UpdateAlertStatusInput,
  UpdateReportStatusInput,
} from "@/types";
import type { OpenApiForecast, OpenApiForecastListResponse } from "@/types/openapi";
import {
  dashboardSummaryFromForecasts,
  openApiForecastsToDistrictForecasts,
  openApiForecastToDistrictForecast,
} from "@/lib/forecast-adapter";
import {
  openApiReportToCitizenReport,
  UI_STATUS_TO_OPENAPI,
  type OpenApiCnnLabel,
  type OpenApiCnnReview,
  type OpenApiReport,
} from "@/lib/report-adapter";
import { citizenReportToBreedingArea } from "@/lib/report-map";
import {
  getMockAlerts,
  getMockBreedingAreas,
  getMockDashboardSummary,
  getMockDistrictForecast,
  getMockForecasts,
  getMockReportById,
  getMockReports,
  mutateMockAlertStatus,
  mutateMockReportStatus,
} from "@/lib/mock-data";
import { openApiAlertToAlert, type OpenApiAlert } from "@/lib/alert-adapter";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/v1").replace(/\/$/, "");
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

let authToken: string | null = null;

export function setAuthToken(token: string | null): void {
  authToken = token;
  if (typeof window !== "undefined") {
    if (token) {
      window.localStorage.setItem("dengue_auth_token", token);
    } else {
      window.localStorage.removeItem("dengue_auth_token");
    }
  }
}

export function getAuthToken(): string | null {
  if (authToken) return authToken;
  if (typeof window !== "undefined") {
    return window.localStorage.getItem("dengue_auth_token");
  }
  return null;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: "Bearer";
  role: "citizen" | "officer";
  expiresIn: number;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const result = await request<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  if (result.role !== "officer") {
    throw new ApiError("Officer login is required for the authority dashboard.", 403);
  }
  setAuthToken(result.accessToken);
  return result;
}

export function logout(): void {
  setAuthToken(null);
}

export function isMockMode(): boolean {
  return USE_MOCK_DATA;
}

export class ApiError extends Error {
  status: number;
  detail?: string;

  constructor(message: string, status: number, detail?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

function mockDelay<T>(data: T, ms = 200): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

function buildQuery(params: Record<string, string | undefined>): string {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value !== "all") {
      qs.set(key, value);
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = path === "/auth/login" ? null : getAuthToken();
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    let detail: string | undefined;
    try {
      const errBody = await response.json();
      detail = errBody?.detail ?? errBody?.message;
    } catch {
      detail = response.statusText;
    }
    throw new ApiError(`Request failed (${response.status}): ${detail || "Unknown error"}`, response.status, detail);
  }

  return (await response.json()) as T;
}

async function fetchOpenApiForecastHorizon(horizonDays: number): Promise<OpenApiForecast[]> {
  const query = buildQuery({
    horizonDays: String(horizonDays),
    page: "1",
    pageSize: "100",
  });
  const payload = await request<OpenApiForecastListResponse>(`/forecasts${query}`);
  return payload.items;
}

/** Load 7/14/28d OpenAPI forecasts and merge for the UI. */
async function fetchLiveForecastItems(): Promise<OpenApiForecast[]> {
  const [h7, h14, h28] = await Promise.all([
    fetchOpenApiForecastHorizon(7),
    fetchOpenApiForecastHorizon(14),
    fetchOpenApiForecastHorizon(28),
  ]);
  return [...h7, ...h14, ...h28];
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockDashboardSummary());
  }
  // /dashboard/summary is not in OpenAPI v0.1.0 — derive from live forecasts.
  const districts = openApiForecastsToDistrictForecasts(await fetchLiveForecastItems());
  return dashboardSummaryFromForecasts(districts);
}

export async function fetchForecasts(params?: {
  province?: string;
  riskLevel?: string;
}): Promise<DistrictForecast[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockForecasts(params));
  }
  let districts = openApiForecastsToDistrictForecasts(await fetchLiveForecastItems());
  if (params?.province && params.province !== "all") {
    districts = districts.filter((d) => d.province === params.province);
  }
  if (params?.riskLevel && params.riskLevel !== "all") {
    districts = districts.filter((d) => d.riskLevel === params.riskLevel);
  }
  return districts;
}

export async function fetchDistrictForecast(district: string): Promise<DistrictForecast> {
  if (USE_MOCK_DATA) {
    const found = getMockDistrictForecast(district);
    if (!found) {
      throw new ApiError(`District "${district}" not found.`, 404);
    }
    return mockDelay(found);
  }
  const code = district.trim().toUpperCase();
  const [h7, h14, h28] = await Promise.all([
    request<OpenApiForecast>(`/forecasts/${encodeURIComponent(code)}?horizonDays=7`).catch(() => null),
    request<OpenApiForecast>(`/forecasts/${encodeURIComponent(code)}?horizonDays=14`).catch(() => null),
    request<OpenApiForecast>(`/forecasts/${encodeURIComponent(code)}?horizonDays=28`).catch(() => null),
  ]);
  const items = [h7, h14, h28].filter((x): x is OpenApiForecast => x != null);
  const found = openApiForecastToDistrictForecast(items, code);
  if (!found) {
    throw new ApiError(`District "${district}" not found.`, 404);
  }
  return found;
}

export async function fetchBreedingAreas(params?: {
  districtId?: string;
  habitatType?: string;
  status?: string;
}): Promise<BreedingArea[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockBreedingAreas(params));
  }
  const reports = await fetchReports({
    districtId: params?.districtId,
  });
  let areas = reports.map(citizenReportToBreedingArea);
  if (params?.status && params.status !== "all") {
    areas = areas.filter((area) => area.status === params.status);
  }
  return areas;
}

export async function fetchReports(filters?: ReportFilters): Promise<CitizenReport[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockReports(filters));
  }
  const params = new URLSearchParams();
  params.set("pageSize", "100");
  if (filters?.cnnResult === "positive" || filters?.cnnResult === "negative") {
    // Server filter is needsReview / status; client filters CNN polarity after adapt.
  }
  const data = await request<{ items: OpenApiReport[] }>(`/reports?${params.toString()}`);
  let items = data.items.map(openApiReportToCitizenReport);
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(
      (r) =>
        r.id.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.districtName.toLowerCase().includes(q)
    );
  }
  if (filters?.districtId && filters.districtId !== "all") {
    items = items.filter((r) => r.districtId === filters.districtId);
  }
  if (filters?.status && filters.status !== "all") {
    items = items.filter((r) => r.status === filters.status);
  }
  if (filters?.cnnResult === "positive") {
    items = items.filter((r) => r.cnnAnalysis.isBreedingSiteDetected);
  }
  if (filters?.cnnResult === "negative") {
    items = items.filter((r) => !r.cnnAnalysis.isBreedingSiteDetected);
  }
  return items;
}

export async function fetchReportById(id: string): Promise<CitizenReport> {
  if (USE_MOCK_DATA) {
    const found = getMockReportById(id);
    if (!found) {
      throw new ApiError(`Citizen report "${id}" not found.`, 404);
    }
    return mockDelay(found);
  }
  const data = await request<OpenApiReport>(`/reports/${id}`);
  return openApiReportToCitizenReport(data);
}

export async function submitCnnLabelReview(
  reportId: string,
  body: {
    correctedLabel: OpenApiCnnLabel;
    action: "confirm" | "relabel" | "drop";
    notes?: string;
    reviewer?: string;
  }
): Promise<OpenApiCnnReview> {
  if (USE_MOCK_DATA) {
    return mockDelay({
      reportId,
      correctedLabel: body.correctedLabel,
      action: body.action,
      notes: body.notes,
      reviewer: body.reviewer || "web_authority",
      reviewedAt: new Date().toISOString(),
    });
  }
  return request<OpenApiCnnReview>(`/reports/${reportId}/cnn-review`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function updateReportStatus(input: UpdateReportStatusInput): Promise<CitizenReport> {
  if (USE_MOCK_DATA) {
    const updated = mutateMockReportStatus(input);
    if (!updated) {
      throw new ApiError(`Citizen report "${input.id}" not found.`, 404);
    }
    return mockDelay(updated, 250);
  }
  const openApiStatus = UI_STATUS_TO_OPENAPI[input.status];
  if (!openApiStatus) {
    throw new ApiError(`Report status "${input.status}" is not writable on the live API.`, 400);
  }
  const data = await request<OpenApiReport>(`/reports/${input.id}`, {
    method: "PATCH",
    body: JSON.stringify({ status: openApiStatus }),
  });
  return openApiReportToCitizenReport(data);
}

export async function fetchAlerts(filters?: AlertFilters): Promise<Alert[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockAlerts(filters));
  }
  const data = await request<{ items: OpenApiAlert[] }>("/alerts?pageSize=200");
  let items = data.items.map(openApiAlertToAlert);
  if (filters?.severity && filters.severity !== "all") {
    items = items.filter((item) => item.severity === filters.severity);
  }
  if (filters?.category && filters.category !== "all") {
    items = items.filter((item) => item.category === filters.category);
  }
  if (filters?.status && filters.status !== "all") {
    items = items.filter((item) => item.status === filters.status);
  }
  if (filters?.districtId && filters.districtId !== "all") {
    items = items.filter((item) => item.districtId === filters.districtId);
  }
  if (filters?.search && filters.search.trim().length > 0) {
    const q = filters.search.trim().toLowerCase();
    items = items.filter((item) =>
      `${item.id} ${item.title} ${item.message} ${item.districtName}`.toLowerCase().includes(q)
    );
  }
  return items;
}

export async function updateAlertStatus(input: UpdateAlertStatusInput): Promise<Alert> {
  if (USE_MOCK_DATA) {
    const updated = mutateMockAlertStatus(input);
    if (!updated) {
      throw new ApiError(`Alert "${input.id}" not found.`, 404);
    }
    return mockDelay(updated, 220);
  }
  const data = await request<OpenApiAlert>(`/alerts/${input.id}`, {
    method: "PATCH",
    body: JSON.stringify({ status: input.status }),
  });
  return openApiAlertToAlert(data);
}
