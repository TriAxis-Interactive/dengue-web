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

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/v1").replace(/\/$/, "");
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

let authToken: string | null = null;

export function setAuthToken(token: string | null): void {
  authToken = token;
}

export function getAuthToken(): string | null {
  if (authToken) return authToken;
  if (typeof window !== "undefined") {
    return window.localStorage.getItem("dengue_auth_token");
  }
  return null;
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
  const token = getAuthToken();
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

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockDashboardSummary());
  }
  return request<DashboardSummary>("/dashboard/summary");
}

export async function fetchForecasts(params?: {
  province?: string;
  riskLevel?: string;
}): Promise<DistrictForecast[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockForecasts(params));
  }
  const query = buildQuery({
    province: params?.province,
    risk_level: params?.riskLevel,
  });
  return request<DistrictForecast[]>(`/forecasts${query}`);
}

export async function fetchDistrictForecast(district: string): Promise<DistrictForecast> {
  if (USE_MOCK_DATA) {
    const found = getMockDistrictForecast(district);
    if (!found) {
      throw new ApiError(`District "${district}" not found.`, 404);
    }
    return mockDelay(found);
  }
  return request<DistrictForecast>(`/forecasts/${encodeURIComponent(district)}`);
}

export async function fetchBreedingAreas(params?: {
  districtId?: string;
  habitatType?: string;
  status?: string;
}): Promise<BreedingArea[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockBreedingAreas(params));
  }
  const query = buildQuery({
    district_id: params?.districtId,
    habitat_type: params?.habitatType,
    status: params?.status,
  });
  return request<BreedingArea[]>(`/maps/breeding-areas${query}`);
}

export async function fetchReports(filters?: ReportFilters): Promise<CitizenReport[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockReports(filters));
  }
  const query = buildQuery({
    search: filters?.search,
    district_id: filters?.districtId,
    status: filters?.status,
    priority: filters?.priority,
    cnn_result: filters?.cnnResult,
  });
  return request<CitizenReport[]>(`/reports${query}`);
}

export async function fetchReportById(id: string): Promise<CitizenReport> {
  if (USE_MOCK_DATA) {
    const found = getMockReportById(id);
    if (!found) {
      throw new ApiError(`Citizen report "${id}" not found.`, 404);
    }
    return mockDelay(found);
  }
  return request<CitizenReport>(`/reports/${encodeURIComponent(id)}`);
}

export async function updateReportStatus(input: UpdateReportStatusInput): Promise<CitizenReport> {
  if (USE_MOCK_DATA) {
    const updated = mutateMockReportStatus(input);
    if (!updated) {
      throw new ApiError(`Citizen report "${input.id}" not found.`, 404);
    }
    return mockDelay(updated, 250);
  }
  return request<CitizenReport>(`/reports/${encodeURIComponent(input.id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({
      status: input.status,
      assigned_unit: input.assignedUnit,
      note: input.note,
    }),
  });
}

export async function fetchAlerts(filters?: AlertFilters): Promise<Alert[]> {
  if (USE_MOCK_DATA) {
    return mockDelay(getMockAlerts(filters));
  }
  const query = buildQuery({
    search: filters?.search,
    severity: filters?.severity,
    category: filters?.category,
    status: filters?.status,
    district_id: filters?.districtId,
  });
  return request<Alert[]>(`/alerts${query}`);
}

export async function updateAlertStatus(input: UpdateAlertStatusInput): Promise<Alert> {
  if (USE_MOCK_DATA) {
    const updated = mutateMockAlertStatus(input);
    if (!updated) {
      throw new ApiError(`Alert "${input.id}" not found.`, 404);
    }
    return mockDelay(updated, 220);
  }
  return request<Alert>(`/alerts/${encodeURIComponent(input.id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({
      status: input.status,
      acknowledged_by: input.acknowledgedBy,
    }),
  });
}

