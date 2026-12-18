"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchAlerts,
  fetchBreedingAreas,
  fetchDashboardSummary,
  fetchDistrictForecast,
  fetchForecasts,
  fetchReportById,
  fetchReports,
  updateAlertStatus,
  updateReportStatus,
} from "@/lib/api";
import { QUERY_PREFIXES_AFTER_REPORT_STATUS } from "@/lib/query-invalidation";
import type { AlertFilters, ReportFilters } from "@/types";

export const queryKeys = {
  dashboard: ["dashboard"] as const,
  forecasts: (params?: { province?: string; riskLevel?: string }) => ["forecasts", params ?? {}] as const,
  districtForecast: (district: string) => ["forecasts", "detail", district] as const,
  breedingAreas: (params?: { districtId?: string; habitatType?: string; status?: string }) =>
    ["breeding-areas", params ?? {}] as const,
  reports: (filters?: ReportFilters) => ["reports", filters ?? {}] as const,
  reportDetail: (id: string) => ["reports", "detail", id] as const,
  alerts: (filters?: AlertFilters) => ["alerts", filters ?? {}] as const,
};

export function useDashboardSummary() {
  return useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: fetchDashboardSummary,
  });
}

export function useForecasts(params?: { province?: string; riskLevel?: string }) {
  return useQuery({
    queryKey: queryKeys.forecasts(params),
    queryFn: () => fetchForecasts(params),
  });
}

export function useDistrictForecast(district: string) {
  return useQuery({
    queryKey: queryKeys.districtForecast(district),
    queryFn: () => fetchDistrictForecast(district),
    enabled: Boolean(district),
  });
}

export function useBreedingAreas(params?: { districtId?: string; habitatType?: string; status?: string }) {
  return useQuery({
    queryKey: queryKeys.breedingAreas(params),
    queryFn: () => fetchBreedingAreas(params),
  });
}

export function useReports(filters?: ReportFilters) {
  return useQuery({
    queryKey: queryKeys.reports(filters),
    queryFn: () => fetchReports(filters),
  });
}

export function useReportDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.reportDetail(id),
    queryFn: () => fetchReportById(id),
    enabled: Boolean(id),
  });
}

export function useUpdateReportStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateReportStatus,
    onSuccess: (updated) => {
      for (const prefix of QUERY_PREFIXES_AFTER_REPORT_STATUS) {
        queryClient.invalidateQueries({ queryKey: [prefix] });
      }
      queryClient.setQueryData(queryKeys.reportDetail(updated.id), updated);
    },
  });
}

export function useAlerts(filters?: AlertFilters, enabled = true) {
  return useQuery({
    queryKey: queryKeys.alerts(filters),
    queryFn: () => fetchAlerts(filters),
    enabled,
  });
}

export function useUpdateAlertStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAlertStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
    },
  });
}

