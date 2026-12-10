import { DISTRICT_BY_CODE, DISTRICT_META } from "@/lib/districts";
import type { DashboardSummary, DistrictForecast, ForecastPoint, RiskLevel } from "@/types";
import type { OpenApiForecast, OpenApiRiskLevel } from "@/types/openapi";

const RISK_RANK: Record<OpenApiRiskLevel, number> = {
  low: 0,
  moderate: 1,
  high: 2,
  very_high: 3,
};

function toUiRisk(level: OpenApiRiskLevel): RiskLevel {
  return level;
}

function pick(items: OpenApiForecast[], horizonDays: number): OpenApiForecast | undefined {
  return items.find((i) => i.horizonDays === horizonDays);
}

function seriesFromPoints(h7?: OpenApiForecast, h14?: OpenApiForecast, h28?: OpenApiForecast): ForecastPoint[] {
  const now = h7?.generatedAt || h14?.generatedAt || h28?.generatedAt || new Date().toISOString();
  const mk = (label: string, f?: OpenApiForecast): ForecastPoint => ({
    epiWeek: label,
    date: now,
    predictedCases: f ? Math.round(f.predictedIncidence) : undefined,
    lowerBound: f?.confidenceLow ?? undefined,
    upperBound: f?.confidenceHigh ?? undefined,
    threshold: 0,
    rainfallMm: 0,
    humidityPct: 0,
    avgTempC: 0,
  });
  return [mk("h7", h7), mk("h14", h14), mk("h28", h28)];
}

/** Merge OpenAPI Forecast rows (multiple horizons) into UI DistrictForecast rows. */
export function openApiForecastsToDistrictForecasts(items: OpenApiForecast[]): DistrictForecast[] {
  const byDistrict = new Map<string, OpenApiForecast[]>();
  for (const item of items) {
    const list = byDistrict.get(item.districtCode) ?? [];
    list.push(item);
    byDistrict.set(item.districtCode, list);
  }

  const out: DistrictForecast[] = [];
  DISTRICT_META.forEach((meta, index) => {
    const group = byDistrict.get(meta.code);
    if (!group || group.length === 0) return;

    const h7 = pick(group, 7);
    const h14 = pick(group, 14);
    const h28 = pick(group, 28);
    const primary = h7 || h14 || h28 || group[0];
    const risk = group.reduce(
      (best, cur) => (RISK_RANK[cur.riskLevel] > RISK_RANK[best] ? cur.riskLevel : best),
      primary.riskLevel
    );

    const predictedNextWeekCases = Math.round((h7 || primary).predictedIncidence);
    const predicted4WeekCases = Math.round((h28 || h14 || primary).predictedIncidence);
    const generatedAt = primary.generatedAt;

    out.push({
      id: meta.code.toLowerCase(),
      order: index + 1,
      name: meta.name,
      province: meta.province,
      lat: meta.lat,
      lng: meta.lng,
      population: meta.population,
      mohDivisionsCount: 0,
      currentWeeklyCases: predictedNextWeekCases,
      previousWeeklyCases: predictedNextWeekCases,
      predictedNextWeekCases,
      predicted4WeekCases,
      incidencePer100k:
        Math.round((predictedNextWeekCases / Math.max(1, meta.population)) * 100000 * 10) / 10,
      trendPct: 0,
      riskLevel: toUiRisk(risk),
      activeAlertsCount: 0,
      rainfall7dMm: 0,
      humidityPct: 0,
      totalTestsConducted: 0,
      positiveTestCases: 0,
      negativeTestCases: 0,
      pendingTestResults: 0,
      positivityRatePct: 0,
      ns1Positive: 0,
      igmPositive: 0,
      pcrConfirmed: 0,
      testingLabsCount: 0,
      lastUpdated: generatedAt,
      series: seriesFromPoints(h7, h14, h28),
    });
  });

  return out;
}

export function openApiForecastToDistrictForecast(
  items: OpenApiForecast[],
  districtCode: string
): DistrictForecast | null {
  const code = districtCode.toUpperCase();
  const meta = DISTRICT_BY_CODE[code as keyof typeof DISTRICT_BY_CODE];
  if (!meta) return null;
  const matched = items.filter((i) => i.districtCode === meta.code);
  if (matched.length === 0) return null;
  return openApiForecastsToDistrictForecasts(matched)[0] ?? null;
}

export function dashboardSummaryFromForecasts(districts: DistrictForecast[]): DashboardSummary {
  const predictedNext = districts.reduce((s, d) => s + d.predictedNextWeekCases, 0);
  const predicted4 = districts.reduce((s, d) => s + d.predicted4WeekCases, 0);
  const veryHigh = districts.filter((d) => d.riskLevel === "very_high").length;
  const highOrAbove = districts.filter(
    (d) => d.riskLevel === "very_high" || d.riskLevel === "high"
  ).length;
  const topRiskDistricts = [...districts]
    .sort((a, b) => RISK_RANK[b.riskLevel as OpenApiRiskLevel] - RISK_RANK[a.riskLevel as OpenApiRiskLevel])
    .slice(0, 5);
  const lastSyncedAt = districts[0]?.lastUpdated || new Date().toISOString();

  return {
    epiWeek: "live",
    lastSyncedAt,
    nationalWeeklyCases: predictedNext,
    weeklyCasesChangePct: 0,
    predicted4WeekNationalCases: predicted4,
    predictedChangePct: 0,
    criticalDistrictsCount: veryHigh,
    highRiskDistrictsCount: highOrAbove,
    pendingReportsCount: 0,
    cnnFlaggedReportsCount: 0,
    activeAlertsCount: 0,
    criticalAlertsCount: 0,
    nationalSeries: [],
    topRiskDistricts,
    recentAlerts: [],
    recentReports: [],
  };
}
