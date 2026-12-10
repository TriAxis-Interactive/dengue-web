/** OpenAPI RiskLevel (forecast / breeding UI). Alert severity stays separate. */
export type RiskLevel = "low" | "moderate" | "high" | "very_high";

export type Province =
  | "Western"
  | "Central"
  | "Southern"
  | "Northern"
  | "Eastern"
  | "North Western"
  | "North Central"
  | "Uva"
  | "Sabaragamuwa";

export interface ForecastPoint {
  epiWeek: string;
  date: string;
  actualCases?: number;
  predictedCases?: number;
  lowerBound?: number;
  upperBound?: number;
  threshold: number;
  rainfallMm: number;
  humidityPct: number;
  avgTempC: number;
}

export interface DistrictForecast {
  id: string;
  order: number;
  name: string;
  province: Province;
  lat: number;
  lng: number;
  population: number;
  mohDivisionsCount: number;
  currentWeeklyCases: number;
  previousWeeklyCases: number;
  predictedNextWeekCases: number;
  predicted4WeekCases: number;
  incidencePer100k: number;
  trendPct: number;
  riskLevel: RiskLevel;
  activeAlertsCount: number;
  rainfall7dMm: number;
  humidityPct: number;
  totalTestsConducted: number;
  positiveTestCases: number;
  negativeTestCases: number;
  pendingTestResults: number;
  positivityRatePct: number;
  ns1Positive: number;
  igmPositive: number;
  pcrConfirmed: number;
  testingLabsCount: number;
  lastUpdated: string;
  series: ForecastPoint[];
}

export type HabitatType =
  | "stagnant_water"
  | "construction_site"
  | "discarded_containers"
  | "blocked_drain"
  | "tire_dump"
  | "marsh_vegetation";

export type BreedingAreaStatus = "active" | "under_treatment" | "cleared";

export interface BreedingArea {
  id: string;
  name: string;
  districtId: string;
  districtName: string;
  mohArea: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  habitatType: HabitatType;
  riskScore: number;
  riskLevel: RiskLevel;
  larvalIndex: number;
  status: BreedingAreaStatus;
  lastInspectedAt: string;
  nearbyReportsCount: number;
  contributingFactors: string[];
  notes: string;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CnnDetection {
  id: string;
  label: string;
  confidence: number;
  bbox: BoundingBox;
}

export interface CnnAnalysis {
  modelVersion: string;
  processedAt: string;
  isBreedingSiteDetected: boolean;
  predictedClass: string;
  confidence: number;
  overallRiskScore: number;
  summary: string;
  detections: CnnDetection[];
}

export type ReportStatus =
  | "pending"
  | "under_review"
  | "verified"
  | "action_dispatched"
  | "resolved"
  | "dismissed";

export type ReportPriority = "low" | "medium" | "high" | "critical";

export type ReporterType = "citizen" | "phi_officer" | "community_volunteer";

export interface ReportNote {
  id: string;
  author: string;
  role: string;
  createdAt: string;
  note: string;
}

export interface CitizenReport {
  id: string;
  title: string;
  description: string;
  districtId: string;
  districtName: string;
  mohArea: string;
  address: string;
  lat: number;
  lng: number;
  submittedAt: string;
  reporterType: ReporterType;
  photoUrl: string;
  status: ReportStatus;
  priority: ReportPriority;
  assignedUnit?: string;
  cnnAnalysis: CnnAnalysis;
  reviewNotes: ReportNote[];
}

export type AlertSeverity = "critical" | "high" | "medium" | "low";

export type AlertCategory =
  | "outbreak_threshold"
  | "forecast_surge"
  | "breeding_cluster"
  | "cnn_high_confidence"
  | "weather_advisory";

export type AlertStatus = "active" | "acknowledged" | "resolved";

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  status: AlertStatus;
  districtId: string;
  districtName: string;
  mohArea?: string;
  triggerMetric: string;
  issuedAt: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  recommendedActions: string[];
}

export interface DashboardSummary {
  epiWeek: string;
  lastSyncedAt: string;
  nationalWeeklyCases: number;
  weeklyCasesChangePct: number;
  predicted4WeekNationalCases: number;
  predictedChangePct: number;
  criticalDistrictsCount: number;
  highRiskDistrictsCount: number;
  pendingReportsCount: number;
  cnnFlaggedReportsCount: number;
  activeAlertsCount: number;
  criticalAlertsCount: number;
  nationalSeries: ForecastPoint[];
  topRiskDistricts: DistrictForecast[];
  recentAlerts: Alert[];
  recentReports: CitizenReport[];
}

export interface ReportFilters {
  search?: string;
  districtId?: string;
  status?: ReportStatus | "all";
  priority?: ReportPriority | "all";
  cnnResult?: "all" | "positive" | "negative";
}

export interface AlertFilters {
  search?: string;
  severity?: AlertSeverity | "all";
  category?: AlertCategory | "all";
  status?: AlertStatus | "all";
  districtId?: string;
}

export interface UpdateReportStatusInput {
  id: string;
  status: ReportStatus;
  assignedUnit?: string;
  note?: string;
  author?: string;
}

export interface UpdateAlertStatusInput {
  id: string;
  status: AlertStatus;
  acknowledgedBy?: string;
}

