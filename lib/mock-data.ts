import type {
  Alert,
  AlertFilters,
  BreedingArea,
  CitizenReport,
  DashboardSummary,
  DistrictForecast,
  ForecastPoint,
  Province,
  ReportFilters,
  RiskLevel,
  UpdateAlertStatusInput,
  UpdateReportStatusInput,
} from "@/types";

interface DistrictSeed {
  id: string;
  order: number;
  name: string;
  province: Province;
  lat: number;
  lng: number;
  population: number;
  mohDivisionsCount: number;
  baseWeekly: number;
  growthFactor: number;
  rainfall7dMm: number;
  humidityPct: number;
  avgTempC: number;
  activeAlertsCount: number;
  totalTestsConducted: number;
  pendingTestResults: number;
  testingLabsCount: number;
}

const DISTRICT_SEEDS: DistrictSeed[] = [
  // Western Province (1–3)
  {
    id: "colombo",
    order: 1,
    name: "Colombo",
    province: "Western",
    lat: 6.9271,
    lng: 79.8612,
    population: 2374000,
    mohDivisionsCount: 16,
    baseWeekly: 465,
    growthFactor: 1.28,
    rainfall7dMm: 168,
    humidityPct: 86,
    avgTempC: 28.4,
    activeAlertsCount: 3,
    totalTestsConducted: 1940,
    pendingTestResults: 74,
    testingLabsCount: 14,
  },
  {
    id: "gampaha",
    order: 2,
    name: "Gampaha",
    province: "Western",
    lat: 7.084,
    lng: 80.0098,
    population: 2438000,
    mohDivisionsCount: 15,
    baseWeekly: 382,
    growthFactor: 1.24,
    rainfall7dMm: 152,
    humidityPct: 84,
    avgTempC: 28.1,
    activeAlertsCount: 2,
    totalTestsConducted: 1620,
    pendingTestResults: 62,
    testingLabsCount: 11,
  },
  {
    id: "kalutara",
    order: 3,
    name: "Kalutara",
    province: "Western",
    lat: 6.5854,
    lng: 79.9607,
    population: 1296000,
    mohDivisionsCount: 13,
    baseWeekly: 196,
    growthFactor: 1.16,
    rainfall7dMm: 142,
    humidityPct: 85,
    avgTempC: 28.0,
    activeAlertsCount: 1,
    totalTestsConducted: 910,
    pendingTestResults: 34,
    testingLabsCount: 7,
  },
  // Central Province (4–6)
  {
    id: "kandy",
    order: 4,
    name: "Kandy",
    province: "Central",
    lat: 7.2906,
    lng: 80.6337,
    population: 1492000,
    mohDivisionsCount: 23,
    baseWeekly: 248,
    growthFactor: 1.19,
    rainfall7dMm: 134,
    humidityPct: 83,
    avgTempC: 25.2,
    activeAlertsCount: 2,
    totalTestsConducted: 1180,
    pendingTestResults: 41,
    testingLabsCount: 9,
  },
  {
    id: "matale",
    order: 5,
    name: "Matale",
    province: "Central",
    lat: 7.4675,
    lng: 80.6234,
    population: 528000,
    mohDivisionsCount: 13,
    baseWeekly: 58,
    growthFactor: 1.03,
    rainfall7dMm: 76,
    humidityPct: 78,
    avgTempC: 26.8,
    activeAlertsCount: 0,
    totalTestsConducted: 360,
    pendingTestResults: 14,
    testingLabsCount: 4,
  },
  {
    id: "nuwara-eliya",
    order: 6,
    name: "Nuwara Eliya",
    province: "Central",
    lat: 6.9497,
    lng: 80.7891,
    population: 774000,
    mohDivisionsCount: 13,
    baseWeekly: 28,
    growthFactor: 0.94,
    rainfall7dMm: 68,
    humidityPct: 81,
    avgTempC: 18.6,
    activeAlertsCount: 0,
    totalTestsConducted: 215,
    pendingTestResults: 9,
    testingLabsCount: 4,
  },
  // Southern Province (7–9)
  {
    id: "galle",
    order: 7,
    name: "Galle",
    province: "Southern",
    lat: 6.0535,
    lng: 80.221,
    population: 1142000,
    mohDivisionsCount: 19,
    baseWeekly: 148,
    growthFactor: 1.11,
    rainfall7dMm: 118,
    humidityPct: 82,
    avgTempC: 28.2,
    activeAlertsCount: 1,
    totalTestsConducted: 780,
    pendingTestResults: 26,
    testingLabsCount: 6,
  },
  {
    id: "matara",
    order: 8,
    name: "Matara",
    province: "Southern",
    lat: 5.9549,
    lng: 80.555,
    population: 871000,
    mohDivisionsCount: 17,
    baseWeekly: 96,
    growthFactor: 1.05,
    rainfall7dMm: 88,
    humidityPct: 80,
    avgTempC: 28.0,
    activeAlertsCount: 0,
    totalTestsConducted: 520,
    pendingTestResults: 18,
    testingLabsCount: 5,
  },
  {
    id: "hambantota",
    order: 9,
    name: "Hambantota",
    province: "Southern",
    lat: 6.1429,
    lng: 81.1212,
    population: 672000,
    mohDivisionsCount: 12,
    baseWeekly: 49,
    growthFactor: 0.97,
    rainfall7dMm: 52,
    humidityPct: 76,
    avgTempC: 29.2,
    activeAlertsCount: 0,
    totalTestsConducted: 310,
    pendingTestResults: 11,
    testingLabsCount: 4,
  },
  // Northern Province (10–14)
  {
    id: "jaffna",
    order: 10,
    name: "Jaffna",
    province: "Northern",
    lat: 9.6615,
    lng: 80.0255,
    population: 625000,
    mohDivisionsCount: 14,
    baseWeekly: 136,
    growthFactor: 1.22,
    rainfall7dMm: 174,
    humidityPct: 87,
    avgTempC: 29.3,
    activeAlertsCount: 1,
    totalTestsConducted: 690,
    pendingTestResults: 29,
    testingLabsCount: 6,
  },
  {
    id: "kilinochchi",
    order: 11,
    name: "Kilinochchi",
    province: "Northern",
    lat: 9.3803,
    lng: 80.377,
    population: 132000,
    mohDivisionsCount: 4,
    baseWeekly: 21,
    growthFactor: 1.05,
    rainfall7dMm: 96,
    humidityPct: 79,
    avgTempC: 29.2,
    activeAlertsCount: 0,
    totalTestsConducted: 165,
    pendingTestResults: 8,
    testingLabsCount: 2,
  },
  {
    id: "mannar",
    order: 12,
    name: "Mannar",
    province: "Northern",
    lat: 8.981,
    lng: 79.9044,
    population: 114000,
    mohDivisionsCount: 5,
    baseWeekly: 18,
    growthFactor: 0.99,
    rainfall7dMm: 62,
    humidityPct: 76,
    avgTempC: 29.4,
    activeAlertsCount: 0,
    totalTestsConducted: 140,
    pendingTestResults: 6,
    testingLabsCount: 2,
  },
  {
    id: "mullaitivu",
    order: 13,
    name: "Mullaitivu",
    province: "Northern",
    lat: 9.2671,
    lng: 80.8142,
    population: 102000,
    mohDivisionsCount: 6,
    baseWeekly: 16,
    growthFactor: 0.95,
    rainfall7dMm: 71,
    humidityPct: 77,
    avgTempC: 29.0,
    activeAlertsCount: 0,
    totalTestsConducted: 125,
    pendingTestResults: 5,
    testingLabsCount: 2,
  },
  {
    id: "vavuniya",
    order: 14,
    name: "Vavuniya",
    province: "Northern",
    lat: 8.7542,
    lng: 80.4982,
    population: 193000,
    mohDivisionsCount: 4,
    baseWeekly: 26,
    growthFactor: 1.07,
    rainfall7dMm: 89,
    humidityPct: 77,
    avgTempC: 29.1,
    activeAlertsCount: 0,
    totalTestsConducted: 195,
    pendingTestResults: 7,
    testingLabsCount: 3,
  },
  // Eastern Province (15–18)
  {
    id: "trincomalee",
    order: 15,
    name: "Trincomalee",
    province: "Eastern",
    lat: 8.5874,
    lng: 81.2152,
    population: 432000,
    mohDivisionsCount: 11,
    baseWeekly: 89,
    growthFactor: 1.18,
    rainfall7dMm: 146,
    humidityPct: 84,
    avgTempC: 29.4,
    activeAlertsCount: 0,
    totalTestsConducted: 495,
    pendingTestResults: 21,
    testingLabsCount: 4,
  },
  {
    id: "batticaloa",
    order: 16,
    name: "Batticaloa",
    province: "Eastern",
    lat: 7.717,
    lng: 81.7,
    population: 583000,
    mohDivisionsCount: 14,
    baseWeekly: 164,
    growthFactor: 1.27,
    rainfall7dMm: 185,
    humidityPct: 88,
    avgTempC: 29.1,
    activeAlertsCount: 2,
    totalTestsConducted: 825,
    pendingTestResults: 33,
    testingLabsCount: 5,
  },
  {
    id: "ampara",
    order: 17,
    name: "Ampara",
    province: "Eastern",
    lat: 7.2912,
    lng: 81.55,
    population: 318000,
    mohDivisionsCount: 7,
    baseWeekly: 36,
    growthFactor: 1.08,
    rainfall7dMm: 118,
    humidityPct: 81,
    avgTempC: 28.9,
    activeAlertsCount: 0,
    totalTestsConducted: 260,
    pendingTestResults: 10,
    testingLabsCount: 3,
  },
  {
    id: "kalmunai",
    order: 18,
    name: "Kalmunai",
    province: "Eastern",
    lat: 7.415,
    lng: 81.815,
    population: 424000,
    mohDivisionsCount: 13,
    baseWeekly: 76,
    growthFactor: 1.17,
    rainfall7dMm: 142,
    humidityPct: 85,
    avgTempC: 29.1,
    activeAlertsCount: 1,
    totalTestsConducted: 385,
    pendingTestResults: 17,
    testingLabsCount: 4,
  },
  // North Western Province (19–20)
  {
    id: "kurunegala",
    order: 19,
    name: "Kurunegala",
    province: "North Western",
    lat: 7.4863,
    lng: 80.3647,
    population: 1728000,
    mohDivisionsCount: 28,
    baseWeekly: 158,
    growthFactor: 1.09,
    rainfall7dMm: 94,
    humidityPct: 79,
    avgTempC: 28.7,
    activeAlertsCount: 1,
    totalTestsConducted: 840,
    pendingTestResults: 24,
    testingLabsCount: 7,
  },
  {
    id: "puttalam",
    order: 20,
    name: "Puttalam",
    province: "North Western",
    lat: 8.0408,
    lng: 79.8394,
    population: 836000,
    mohDivisionsCount: 12,
    baseWeekly: 84,
    growthFactor: 1.06,
    rainfall7dMm: 79,
    humidityPct: 78,
    avgTempC: 29.5,
    activeAlertsCount: 0,
    totalTestsConducted: 465,
    pendingTestResults: 16,
    testingLabsCount: 4,
  },
  // North Central Province (21–22)
  {
    id: "anuradhapura",
    order: 21,
    name: "Anuradhapura",
    province: "North Central",
    lat: 8.3114,
    lng: 80.4037,
    population: 954000,
    mohDivisionsCount: 22,
    baseWeekly: 68,
    growthFactor: 1.02,
    rainfall7dMm: 64,
    humidityPct: 75,
    avgTempC: 29.8,
    activeAlertsCount: 0,
    totalTestsConducted: 410,
    pendingTestResults: 13,
    testingLabsCount: 5,
  },
  {
    id: "polonnaruwa",
    order: 22,
    name: "Polonnaruwa",
    province: "North Central",
    lat: 7.9403,
    lng: 81.0188,
    population: 446000,
    mohDivisionsCount: 7,
    baseWeekly: 38,
    growthFactor: 0.96,
    rainfall7dMm: 55,
    humidityPct: 74,
    avgTempC: 29.6,
    activeAlertsCount: 0,
    totalTestsConducted: 245,
    pendingTestResults: 9,
    testingLabsCount: 3,
  },
  // Uva Province (23–24)
  {
    id: "badulla",
    order: 23,
    name: "Badulla",
    province: "Uva",
    lat: 6.9934,
    lng: 81.055,
    population: 889000,
    mohDivisionsCount: 16,
    baseWeekly: 72,
    growthFactor: 1.04,
    rainfall7dMm: 92,
    humidityPct: 79,
    avgTempC: 24.5,
    activeAlertsCount: 0,
    totalTestsConducted: 430,
    pendingTestResults: 15,
    testingLabsCount: 5,
  },
  {
    id: "monaragala",
    order: 24,
    name: "Monaragala",
    province: "Uva",
    lat: 6.8728,
    lng: 81.3507,
    population: 504000,
    mohDivisionsCount: 11,
    baseWeekly: 44,
    growthFactor: 0.98,
    rainfall7dMm: 58,
    humidityPct: 74,
    avgTempC: 28.8,
    activeAlertsCount: 0,
    totalTestsConducted: 270,
    pendingTestResults: 10,
    testingLabsCount: 3,
  },
  // Sabaragamuwa Province (25–26)
  {
    id: "ratnapura",
    order: 25,
    name: "Ratnapura",
    province: "Sabaragamuwa",
    lat: 6.7056,
    lng: 80.3847,
    population: 1185000,
    mohDivisionsCount: 18,
    baseWeekly: 172,
    growthFactor: 1.14,
    rainfall7dMm: 161,
    humidityPct: 86,
    avgTempC: 27.6,
    activeAlertsCount: 1,
    totalTestsConducted: 890,
    pendingTestResults: 28,
    testingLabsCount: 6,
  },
  {
    id: "kegalle",
    order: 26,
    name: "Kegalle",
    province: "Sabaragamuwa",
    lat: 7.2513,
    lng: 80.3464,
    population: 892000,
    mohDivisionsCount: 11,
    baseWeekly: 112,
    growthFactor: 1.08,
    rainfall7dMm: 112,
    humidityPct: 81,
    avgTempC: 27.4,
    activeAlertsCount: 0,
    totalTestsConducted: 590,
    pendingTestResults: 19,
    testingLabsCount: 5,
  },
];

const EPI_WEEKS = [
  { epiWeek: "W38", date: "2026-09-20" },
  { epiWeek: "W39", date: "2026-09-27" },
  { epiWeek: "W40", date: "2026-10-04" },
  { epiWeek: "W41", date: "2026-10-11" },
  { epiWeek: "W42", date: "2026-10-18" },
  { epiWeek: "W43", date: "2026-10-25" },
  { epiWeek: "W44", date: "2026-11-01" },
  { epiWeek: "W45", date: "2026-11-08" },
  { epiWeek: "W46", date: "2026-11-15" },
  { epiWeek: "W47", date: "2026-11-22" },
  { epiWeek: "W48", date: "2026-11-29" },
  { epiWeek: "W49", date: "2026-12-06" },
  { epiWeek: "W50", date: "2026-12-13" },
  { epiWeek: "W51", date: "2026-12-20" },
  { epiWeek: "W52", date: "2026-12-27" },
  { epiWeek: "W01", date: "2027-01-03" },
];

function computeRiskLevel(incidencePer100k: number, trendPct: number): RiskLevel {
  if (incidencePer100k >= 17.5 || (incidencePer100k >= 14 && trendPct >= 18)) {
    return "critical";
  }
  if (incidencePer100k >= 11.5 || (incidencePer100k >= 8.5 && trendPct >= 14)) {
    return "high";
  }
  if (incidencePer100k >= 6.5) {
    return "moderate";
  }
  return "low";
}

const POSITIVE_TEST_CASES_BY_ID: Record<string, number> = {
  colombo: 1284,
  gampaha: 1042,
  kalutara: 564,
  kandy: 682,
  matale: 157,
  "nuwara-eliya": 28,
  galle: 412,
  matara: 195,
  hambantota: 54,
  jaffna: 349,
  kilinochchi: 17,
  mannar: 16,
  mullaitivu: 14,
  vavuniya: 19,
  trincomalee: 117,
  batticaloa: 248,
  ampara: 25,
  kalmunai: 161,
  kurunegala: 334,
  puttalam: 190,
  anuradhapura: 72,
  polonnaruwa: 50,
  badulla: 150,
  monaragala: 78,
  ratnapura: 483,
  kegalle: 420,
};

function buildDistrictForecast(seed: DistrictSeed, idx: number): DistrictForecast {
  const threshold = Math.max(25, Math.round(seed.baseWeekly * 0.92));
  const series: ForecastPoint[] = [];

  for (let w = 0; w < 16; w++) {
    const seasonalWave = Math.sin((w + idx * 0.6) * 0.45) * 0.08;
    const ramp = w < 12 ? 0.72 + (w / 11) * (seed.growthFactor - 0.72) : seed.growthFactor + ((w - 11) * (seed.growthFactor - 1) * 0.45);
    const val = Math.max(8, Math.round(seed.baseWeekly * (ramp + seasonalWave)));
    const rainfall = Math.max(
      18,
      Math.round(seed.rainfall7dMm * (0.58 + (w / 15) * 0.52 + Math.cos(w + idx) * 0.14))
    );
    const humidity = Math.min(94, Math.max(64, Math.round(seed.humidityPct - 4 + (w / 15) * 5)));

    if (w < 12) {
      series.push({
        epiWeek: EPI_WEEKS[w].epiWeek,
        date: EPI_WEEKS[w].date,
        actualCases: val,
        predictedCases: w === 11 ? val : undefined,
        threshold,
        rainfallMm: rainfall,
        humidityPct: humidity,
        avgTempC: seed.avgTempC,
      });
    } else {
      const margin = Math.max(4, Math.round(val * (0.09 + (w - 11) * 0.025)));
      series.push({
        epiWeek: EPI_WEEKS[w].epiWeek,
        date: EPI_WEEKS[w].date,
        predictedCases: val,
        lowerBound: Math.max(4, val - margin),
        upperBound: val + margin,
        threshold,
        rainfallMm: rainfall,
        humidityPct: humidity,
        avgTempC: seed.avgTempC,
      });
    }
  }

  const currentWeeklyCases = series[11].actualCases ?? seed.baseWeekly;
  const previousWeeklyCases = series[10].actualCases ?? seed.baseWeekly;
  const predictedNextWeekCases = series[12].predictedCases ?? currentWeeklyCases;
  const predicted4WeekCases =
    (series[12].predictedCases ?? 0) +
    (series[13].predictedCases ?? 0) +
    (series[14].predictedCases ?? 0) +
    (series[15].predictedCases ?? 0);

  const incidencePer100k = Math.round(((currentWeeklyCases / seed.population) * 100000) * 10) / 10;
  const trendPct =
    Math.round((((predictedNextWeekCases - previousWeeklyCases) / Math.max(1, previousWeeklyCases)) * 100) * 10) / 10;

  const positiveTestCases = POSITIVE_TEST_CASES_BY_ID[seed.id] ?? currentWeeklyCases;
  const ns1Positive = Math.round(positiveTestCases * 0.56);
  const igmPositive = Math.round(positiveTestCases * 0.29);
  const pcrConfirmed = Math.max(0, positiveTestCases - ns1Positive - igmPositive);
  const negativeTestCases = Math.max(0, seed.totalTestsConducted - positiveTestCases - seed.pendingTestResults);
  const positivityRatePct =
    Math.round(
      (positiveTestCases / Math.max(1, seed.totalTestsConducted - seed.pendingTestResults)) * 1000
    ) / 10;

  return {
    id: seed.id,
    order: seed.order,
    name: seed.name,
    province: seed.province,
    lat: seed.lat,
    lng: seed.lng,
    population: seed.population,
    mohDivisionsCount: seed.mohDivisionsCount,
    currentWeeklyCases,
    previousWeeklyCases,
    predictedNextWeekCases,
    predicted4WeekCases,
    incidencePer100k,
    trendPct,
    riskLevel: computeRiskLevel(incidencePer100k, trendPct),
    activeAlertsCount: seed.activeAlertsCount,
    rainfall7dMm: seed.rainfall7dMm,
    humidityPct: seed.humidityPct,
    totalTestsConducted: seed.totalTestsConducted,
    positiveTestCases,
    negativeTestCases,
    pendingTestResults: seed.pendingTestResults,
    positivityRatePct,
    ns1Positive,
    igmPositive,
    pcrConfirmed,
    testingLabsCount: seed.testingLabsCount,
    lastUpdated: "2026-12-06T06:30:00+05:30",
    series,
  };
}

const DISTRICT_FORECASTS: DistrictForecast[] = DISTRICT_SEEDS.map(buildDistrictForecast);

const INITIAL_BREEDING_AREAS: BreedingArea[] = [
  {
    id: "BA-COL-01",
    name: "Dematagoda Rail Yard & Drainage Corridor",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Colombo Municipal Council (D2)",
    lat: 6.9355,
    lng: 79.8788,
    radiusMeters: 420,
    habitatType: "blocked_drain",
    riskScore: 93,
    riskLevel: "critical",
    larvalIndex: 28.4,
    status: "active",
    lastInspectedAt: "2026-12-05T15:20:00+05:30",
    nearbyReportsCount: 5,
    contributingFactors: ["Blocked storm culvert", "Discarded rail yard tires", "168 mm 7-day rainfall"],
    notes: "High Aedes aegypti larval density observed during PHI sweep.",
  },
  {
    id: "BA-COL-02",
    name: "Wellawatte Canal Bank Construction Cluster",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Dehiwala-Mt. Lavinia MOH",
    lat: 6.8741,
    lng: 79.8608,
    radiusMeters: 350,
    habitatType: "construction_site",
    riskScore: 87,
    riskLevel: "critical",
    larvalIndex: 24.1,
    status: "under_treatment",
    lastInspectedAt: "2026-12-05T11:10:00+05:30",
    nearbyReportsCount: 4,
    contributingFactors: ["Open basement excavation", "Uncovered curing tanks", "Dense residential perimeter"],
    notes: "Temephos larvicide application started; 48h follow-up scheduled.",
  },
  {
    id: "BA-COL-03",
    name: "Kolonnawa Low-Lying Marsh Fringe",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Kolonnawa MOH",
    lat: 6.9328,
    lng: 79.8925,
    radiusMeters: 520,
    habitatType: "stagnant_water",
    riskScore: 82,
    riskLevel: "high",
    larvalIndex: 19.6,
    status: "active",
    lastInspectedAt: "2026-12-04T16:40:00+05:30",
    nearbyReportsCount: 3,
    contributingFactors: ["Post-rain waterlogging", "Blocked side trenches", "Solid waste accumulation"],
    notes: "Requires municipal backhoe clearing prior to next rain band.",
  },
  {
    id: "BA-GAM-01",
    name: "Kelaniya Industrial Tire & Scrap Depot",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Kelaniya MOH",
    lat: 6.9553,
    lng: 79.9219,
    radiusMeters: 380,
    habitatType: "tire_dump",
    riskScore: 91,
    riskLevel: "critical",
    larvalIndex: 26.8,
    status: "active",
    lastInspectedAt: "2026-12-06T08:45:00+05:30",
    nearbyReportsCount: 4,
    contributingFactors: ["Open-air tire stacks", "Zero shed roofing", "High worker footfall"],
    notes: "Legal notice drafted under Mosquito-Borne Disease Prevention Act.",
  },
  {
    id: "BA-GAM-02",
    name: "Negombo Lagoon Boatyard & Containers",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Negombo MOH",
    lat: 7.2083,
    lng: 79.8358,
    radiusMeters: 450,
    habitatType: "discarded_containers",
    riskScore: 76,
    riskLevel: "high",
    larvalIndex: 16.5,
    status: "under_treatment",
    lastInspectedAt: "2026-12-04T10:15:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Uncovered fiberglass hulls", "Discarded paint cans", "Coastal humidity > 84%"],
    notes: "Community clean-up campaign coordinated with Fisheries Society.",
  },
  {
    id: "BA-GAM-03",
    name: "Kadawatha Highway Interchange Runoff Basin",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Mahara MOH",
    lat: 7.0014,
    lng: 79.9519,
    radiusMeters: 310,
    habitatType: "blocked_drain",
    riskScore: 71,
    riskLevel: "high",
    larvalIndex: 14.2,
    status: "active",
    lastInspectedAt: "2026-12-03T14:30:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Silt-clogged roadside drain", "Stagnant culverts"],
    notes: "RDA drainage maintenance requested.",
  },
  {
    id: "BA-KAN-01",
    name: "Peradeniya Bus Stand & Market Drain",
    districtId: "kandy",
    districtName: "Kandy",
    mohArea: "Gangawata Korale MOH",
    lat: 7.2695,
    lng: 80.5936,
    radiusMeters: 290,
    habitatType: "blocked_drain",
    riskScore: 79,
    riskLevel: "high",
    larvalIndex: 18.0,
    status: "active",
    lastInspectedAt: "2026-12-05T13:05:00+05:30",
    nearbyReportsCount: 3,
    contributingFactors: ["Plastic food containers", "Blocked concrete gutter", "High commuter density"],
    notes: "Daily municipal flushing scheduled for 06:00.",
  },
  {
    id: "BA-KAN-02",
    name: "Katugastota Riverbank Storage Yard",
    districtId: "kandy",
    districtName: "Kandy",
    mohArea: "Akurana MOH",
    lat: 7.3335,
    lng: 80.6206,
    radiusMeters: 340,
    habitatType: "discarded_containers",
    riskScore: 74,
    riskLevel: "high",
    larvalIndex: 15.8,
    status: "under_treatment",
    lastInspectedAt: "2026-12-04T09:50:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Open water drums", "Shaded backyard canopy"],
    notes: "Drums fitted with mesh covers during PHI visit.",
  },
  {
    id: "BA-BAT-01",
    name: "Kallady Lagoon Fringe & Canal Culvert",
    districtId: "batticaloa",
    districtName: "Batticaloa",
    mohArea: "Batticaloa MOH",
    lat: 7.7102,
    lng: 81.7145,
    radiusMeters: 480,
    habitatType: "stagnant_water",
    riskScore: 89,
    riskLevel: "critical",
    larvalIndex: 25.3,
    status: "active",
    lastInspectedAt: "2026-12-06T07:30:00+05:30",
    nearbyReportsCount: 3,
    contributingFactors: ["Northeast monsoon inundation", "Coconut husk debris", "Blocked tidal sluice"],
    notes: "Priority thermal fogging & larvicide zone.",
  },
  {
    id: "BA-BAT-02",
    name: "Eravur Market & Abandoned Lot",
    districtId: "batticaloa",
    districtName: "Batticaloa",
    mohArea: "Eravur MOH",
    lat: 7.7745,
    lng: 81.6038,
    radiusMeters: 320,
    habitatType: "discarded_containers",
    riskScore: 77,
    riskLevel: "high",
    larvalIndex: 17.1,
    status: "active",
    lastInspectedAt: "2026-12-05T10:25:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Uncovered rain barrels", "Discarded market crates"],
    notes: "PHI team assigned for house-to-house inspection.",
  },
  {
    id: "BA-KAL-01",
    name: "Panadura Railway Quarters Drainage",
    districtId: "kalutara",
    districtName: "Kalutara",
    mohArea: "Panadura MOH",
    lat: 6.7132,
    lng: 79.9046,
    radiusMeters: 330,
    habitatType: "blocked_drain",
    riskScore: 75,
    riskLevel: "high",
    larvalIndex: 15.9,
    status: "active",
    lastInspectedAt: "2026-12-04T15:00:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Stagnant gutter lines", "Overgrown yard foliage"],
    notes: "Notice issued to property caretakers.",
  },
  {
    id: "BA-RAT-01",
    name: "Kuruwita Gem Pit & Peri-Urban Cluster",
    districtId: "ratnapura",
    districtName: "Ratnapura",
    mohArea: "Kuruwita MOH",
    lat: 6.7742,
    lng: 80.3712,
    radiusMeters: 440,
    habitatType: "stagnant_water",
    riskScore: 81,
    riskLevel: "high",
    larvalIndex: 20.2,
    status: "active",
    lastInspectedAt: "2026-12-05T12:10:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Abandoned gem pits holding rainwater", "High humidity 86%"],
    notes: "Backfilling & Bti biological larvicide scheduled.",
  },
  {
    id: "BA-GAL-01",
    name: "Karapitiya Hospital Perimeter Construction",
    districtId: "galle",
    districtName: "Galle",
    mohArea: "Bope-Poddala MOH",
    lat: 6.0672,
    lng: 80.2261,
    radiusMeters: 280,
    habitatType: "construction_site",
    riskScore: 68,
    riskLevel: "moderate",
    larvalIndex: 11.4,
    status: "cleared",
    lastInspectedAt: "2026-12-05T16:45:00+05:30",
    nearbyReportsCount: 1,
    contributingFactors: ["Concrete curing slabs", "Temporary roof tarps"],
    notes: "Cleared and verified negative on follow-up inspection.",
  },
  {
    id: "BA-JAF-01",
    name: "Nallur Temple Approach & Pond Basin",
    districtId: "jaffna",
    districtName: "Jaffna",
    mohArea: "Jaffna MOH",
    lat: 9.6745,
    lng: 80.0295,
    radiusMeters: 370,
    habitatType: "stagnant_water",
    riskScore: 80,
    riskLevel: "high",
    larvalIndex: 18.7,
    status: "active",
    lastInspectedAt: "2026-12-06T08:15:00+05:30",
    nearbyReportsCount: 2,
    contributingFactors: ["Monsoon rainwater pooling", "Uncovered cement tanks"],
    notes: "Coordinate with Jaffna MC sanitation unit.",
  },
  {
    id: "BA-KUR-01",
    name: "Kurunegala Lake Spillway & Shrub Verge",
    districtId: "kurunegala",
    districtName: "Kurunegala",
    mohArea: "Kurunegala MOH",
    lat: 7.491,
    lng: 80.3718,
    radiusMeters: 360,
    habitatType: "marsh_vegetation",
    riskScore: 64,
    riskLevel: "moderate",
    larvalIndex: 10.6,
    status: "under_treatment",
    lastInspectedAt: "2026-12-03T11:30:00+05:30",
    nearbyReportsCount: 1,
    contributingFactors: ["Marginal vegetation trapping bottles", "Slow spillway outflow"],
    notes: "Vegetation clearing underway.",
  },
  {
    id: "BA-TRI-01",
    name: "China Bay Dockyard Scrap Compound",
    districtId: "trincomalee",
    districtName: "Trincomalee",
    mohArea: "Trincomalee MOH",
    lat: 8.5542,
    lng: 81.198,
    radiusMeters: 400,
    habitatType: "tire_dump",
    riskScore: 73,
    riskLevel: "high",
    larvalIndex: 15.1,
    status: "active",
    lastInspectedAt: "2026-12-04T14:20:00+05:30",
    nearbyReportsCount: 1,
    contributingFactors: ["Heavy equipment tires", "146 mm weekly rainfall"],
    notes: "Joint inspection planned with Port Health Office.",
  },
  {
    id: "BA-MAT-01",
    name: "Matara Fort Seaside Drain Network",
    districtId: "matara",
    districtName: "Matara",
    mohArea: "Matara MOH",
    lat: 5.9485,
    lng: 80.5469,
    radiusMeters: 260,
    habitatType: "blocked_drain",
    riskScore: 54,
    riskLevel: "moderate",
    larvalIndex: 8.2,
    status: "cleared",
    lastInspectedAt: "2026-12-02T15:10:00+05:30",
    nearbyReportsCount: 1,
    contributingFactors: ["Sand-blocked outlet", "Leaf litter"],
    notes: "Drain cleared; zero larvae on re-check.",
  },
  {
    id: "BA-KEG-01",
    name: "Mawanella Town Market Back-Alley",
    districtId: "kegalle",
    districtName: "Kegalle",
    mohArea: "Mawanella MOH",
    lat: 7.2535,
    lng: 80.4455,
    radiusMeters: 290,
    habitatType: "discarded_containers",
    riskScore: 67,
    riskLevel: "moderate",
    larvalIndex: 12.1,
    status: "active",
    lastInspectedAt: "2026-12-04T13:15:00+05:30",
    nearbyReportsCount: 1,
    contributingFactors: ["Styrofoam boxes", "Uncovered rain barrels"],
    notes: "Scheduled for market committee inspection.",
  },
];

const INITIAL_REPORTS: CitizenReport[] = [
  {
    id: "RPT-2026-0412",
    title: "Stacked vehicle tires holding rainwater behind Dematagoda depot",
    description:
      "Over 15 discarded truck tires and an open blue barrel accumulating dark stagnant water beside a residential lane.",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Colombo Municipal Council (D2)",
    address: "No. 48, Baseline Lane South, Dematagoda, Colombo 09",
    lat: 6.9348,
    lng: 79.878,
    submittedAt: "2026-12-06T09:15:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/stagnant-tires.svg",
    status: "pending",
    priority: "critical",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-06T09:15:24+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Discarded Tires & Stagnant Water",
      confidence: 0.94,
      overallRiskScore: 92,
      summary:
        "Automated CNN screening detected stacked tires with pooled water and an uncovered artificial container.",
      detections: [
        {
          id: "det-1",
          label: "Discarded Tire Stack",
          confidence: 0.94,
          bbox: { x: 18, y: 46, width: 38, height: 34 },
        },
        {
          id: "det-2",
          label: "Stagnant Water Pool",
          confidence: 0.89,
          bbox: { x: 16, y: 56, width: 48, height: 30 },
        },
        {
          id: "det-3",
          label: "Uncovered Plastic Barrel",
          confidence: 0.82,
          bbox: { x: 64, y: 54, width: 20, height: 26 },
        },
      ],
    },
    reviewNotes: [
      {
        id: "note-412-1",
        author: "System Triage",
        role: "Automated Pre-Screening",
        createdAt: "2026-12-06T09:15:25+05:30",
        note: "Flagged high priority: CNN confidence 94% within active Dematagoda outbreak cluster.",
      },
    ],
  },
  {
    id: "RPT-2026-0411",
    title: "Flooded basement pit at unfinished apartment block in Kelaniya",
    description:
      "Construction stalled for three weeks; basement slab holds ~25cm of rainwater with visible mosquito larvae.",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Kelaniya MOH",
    address: "112 Biyagama Road, Peliyagoda, Gampaha",
    lat: 6.961,
    lng: 79.9085,
    submittedAt: "2026-12-06T08:10:00+05:30",
    reporterType: "phi_officer",
    photoUrl: "/mock-photos/construction-pit.svg",
    status: "verified",
    priority: "critical",
    assignedUnit: "PHI Team Gampaha-04",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-06T08:10:18+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Construction Pit Pooling",
      confidence: 0.91,
      overallRiskScore: 88,
      summary:
        "Large concrete basin containing stagnant rainwater plus uncovered site bucket identified.",
      detections: [
        {
          id: "det-4",
          label: "Pooled Concrete Pit",
          confidence: 0.91,
          bbox: { x: 13, y: 49, width: 67, height: 37 },
        },
        {
          id: "det-5",
          label: "Open Site Bucket",
          confidence: 0.78,
          bbox: { x: 79, y: 61, width: 13, height: 17 },
        },
      ],
    },
    reviewNotes: [
      {
        id: "note-411-1",
        author: "Dr. R. Senanayake",
        role: "Regional Epidemiologist",
        createdAt: "2026-12-06T08:50:00+05:30",
        note: "Verified on field photo. Assigned PHI Team Gampaha-04 for dewatering notice and larvicide.",
      },
    ],
  },
  {
    id: "RPT-2026-0410",
    title: "Clogged roadside storm drain backing up near Nugegoda junction",
    description:
      "Plastic bottles and silt blocking concrete roadside drain outside school perimeter.",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Nugegoda MOH",
    address: "High Level Road, Near Anula Vidyalaya, Nugegoda",
    lat: 6.8662,
    lng: 79.8985,
    submittedAt: "2026-12-06T07:35:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/blocked-gutter.svg",
    status: "action_dispatched",
    priority: "high",
    assignedUnit: "CMC Vector Control Squad B",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-06T07:35:19+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Blocked Drain & Debris",
      confidence: 0.87,
      overallRiskScore: 81,
      summary:
        "Stagnant water channel obstructed by solid waste and discarded plastic containers.",
      detections: [
        {
          id: "det-6",
          label: "Stagnant Drain Channel",
          confidence: 0.87,
          bbox: { x: 8, y: 47, width: 84, height: 30 },
        },
        {
          id: "det-7",
          label: "Floating Debris Cluster",
          confidence: 0.81,
          bbox: { x: 30, y: 54, width: 35, height: 20 },
        },
      ],
    },
    reviewNotes: [
      {
        id: "note-410-1",
        author: "PHI K. Jayasuriya",
        role: "Public Health Inspector",
        createdAt: "2026-12-06T09:05:00+05:30",
        note: "Dispatched CMC Vector Control Squad B; school perimeter prioritized.",
      },
    ],
  },
  {
    id: "RPT-2026-0409",
    title: "Uncovered blue water storage drums in Peradeniya lane",
    description:
      "Three open 200L drums and terracotta pots collecting rainwater behind commercial row.",
    districtId: "kandy",
    districtName: "Kandy",
    mohArea: "Gangawata Korale MOH",
    address: "74 Galaha Road, Peradeniya, Kandy",
    lat: 7.2661,
    lng: 80.5974,
    submittedAt: "2026-12-05T17:45:00+05:30",
    reporterType: "community_volunteer",
    photoUrl: "/mock-photos/water-drums.svg",
    status: "under_review",
    priority: "high",
    assignedUnit: "Kandy MOH Unit 2",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-05T17:45:21+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Uncovered Water Containers",
      confidence: 0.92,
      overallRiskScore: 85,
      summary:
        "Multiple open water storage barrels and earthenware pots showing standing water surfaces.",
      detections: [
        {
          id: "det-8",
          label: "Open Water Barrels",
          confidence: 0.92,
          bbox: { x: 18, y: 38, width: 39, height: 43 },
        },
        {
          id: "det-9",
          label: "Uncovered Clay/Plastic Pots",
          confidence: 0.84,
          bbox: { x: 61, y: 56, width: 28, height: 27 },
        },
      ],
    },
    reviewNotes: [],
  },
  {
    id: "RPT-2026-0408",
    title: "Stagnant canal margin with coconut husks in Kallady",
    description:
      "Slow-moving canal section blocked by vegetation and coconut husks following monsoon showers.",
    districtId: "batticaloa",
    districtName: "Batticaloa",
    mohArea: "Batticaloa MOH",
    address: "Kallady Bridge Approach, Batticaloa",
    lat: 7.7115,
    lng: 81.712,
    submittedAt: "2026-12-05T15:20:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/canal-debris.svg",
    status: "pending",
    priority: "high",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-05T15:20:14+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Stagnant Canal & Organic Debris",
      confidence: 0.85,
      overallRiskScore: 79,
      summary:
        "Standing canal water with trapped organic shells and plastic waste along embankment.",
      detections: [
        {
          id: "det-10",
          label: "Stagnant Canal Water",
          confidence: 0.85,
          bbox: { x: 8, y: 42, width: 84, height: 42 },
        },
      ],
    },
    reviewNotes: [],
  },
  {
    id: "RPT-2026-0407",
    title: "Cleared courtyard verification photo near Galle Fort",
    description:
      "Resident submitted follow-up photo confirming covered tank and dry paved courtyard.",
    districtId: "galle",
    districtName: "Galle",
    mohArea: "Galle Municipal MOH",
    address: "19 Pedlar Street, Fort, Galle",
    lat: 6.0285,
    lng: 80.217,
    submittedAt: "2026-12-05T12:10:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/clean-courtyard.svg",
    status: "resolved",
    priority: "low",
    assignedUnit: "Galle MC PHI 01",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-05T12:10:11+05:30",
      isBreedingSiteDetected: false,
      predictedClass: "No Active Breeding Hazard",
      confidence: 0.93,
      overallRiskScore: 14,
      summary:
        "No stagnant water pools or uncovered artificial containers detected in image.",
      detections: [],
    },
    reviewNotes: [
      {
        id: "note-407-1",
        author: "PHI M. De Silva",
        role: "Public Health Inspector",
        createdAt: "2026-12-05T14:00:00+05:30",
        note: "Follow-up confirmed compliant; marked resolved.",
      },
    ],
  },
  {
    id: "RPT-2026-0406",
    title: "Abandoned tire pile beside auto workshop in Ratnapura",
    description: "Outdoor stack of worn lorry tires behind New Town service bay.",
    districtId: "ratnapura",
    districtName: "Ratnapura",
    mohArea: "Ratnapura MC MOH",
    address: "Colombo Road, New Town, Ratnapura",
    lat: 6.6995,
    lng: 80.391,
    submittedAt: "2026-12-05T10:30:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/stagnant-tires.svg",
    status: "action_dispatched",
    priority: "high",
    assignedUnit: "Ratnapura PHI Squad 02",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-05T10:30:19+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Discarded Tires & Stagnant Water",
      confidence: 0.9,
      overallRiskScore: 86,
      summary: "Tire dump and water container detected near workshop boundary.",
      detections: [
        {
          id: "det-11",
          label: "Discarded Tire Stack",
          confidence: 0.9,
          bbox: { x: 18, y: 46, width: 38, height: 34 },
        },
      ],
    },
    reviewNotes: [
      {
        id: "note-406-1",
        author: "PHI S. Bandara",
        role: "Public Health Inspector",
        createdAt: "2026-12-05T11:45:00+05:30",
        note: "Owner contacted; PHI team dispatched for mandatory tire removal.",
      },
    ],
  },
  {
    id: "RPT-2026-0405",
    title: "Open construction sump near Nallur Kovil Road",
    description: "Rainwater pooled inside unsealed foundation pit at commercial renovation.",
    districtId: "jaffna",
    districtName: "Jaffna",
    mohArea: "Jaffna MOH",
    address: "Point Pedro Road, Nallur, Jaffna",
    lat: 9.6732,
    lng: 80.0314,
    submittedAt: "2026-12-04T16:50:00+05:30",
    reporterType: "community_volunteer",
    photoUrl: "/mock-photos/construction-pit.svg",
    status: "verified",
    priority: "high",
    assignedUnit: "Jaffna MC Vector Unit",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-04T16:50:22+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Construction Pit Pooling",
      confidence: 0.88,
      overallRiskScore: 83,
      summary: "Standing water inside concrete excavation cavity.",
      detections: [
        {
          id: "det-12",
          label: "Pooled Concrete Pit",
          confidence: 0.88,
          bbox: { x: 13, y: 49, width: 67, height: 37 },
        },
      ],
    },
    reviewNotes: [],
  },
  {
    id: "RPT-2026-0404",
    title: "Blocked market gutter in Panadura town",
    description: "Stagnant water overflowing along fish market rear lane.",
    districtId: "kalutara",
    districtName: "Kalutara",
    mohArea: "Panadura MOH",
    address: "Station Road, Panadura",
    lat: 6.7155,
    lng: 79.9052,
    submittedAt: "2026-12-04T14:20:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/blocked-gutter.svg",
    status: "under_review",
    priority: "medium",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-04T14:20:15+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Blocked Drain & Debris",
      confidence: 0.83,
      overallRiskScore: 74,
      summary: "Roadside drain blocked by discarded plastic and organic matter.",
      detections: [
        {
          id: "det-13",
          label: "Stagnant Drain Channel",
          confidence: 0.83,
          bbox: { x: 8, y: 47, width: 84, height: 30 },
        },
      ],
    },
    reviewNotes: [],
  },
  {
    id: "RPT-2026-0403",
    title: "Uncovered rainwater collection drums in Negombo",
    description: "Household storage barrels left open after weekend rain.",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Negombo MOH",
    address: "Sea Street, Negombo",
    lat: 7.211,
    lng: 79.839,
    submittedAt: "2026-12-04T11:05:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/water-drums.svg",
    status: "pending",
    priority: "medium",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-04T11:05:17+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Uncovered Water Containers",
      confidence: 0.89,
      overallRiskScore: 80,
      summary: "Open plastic drums holding standing rainwater.",
      detections: [
        {
          id: "det-14",
          label: "Open Water Barrels",
          confidence: 0.89,
          bbox: { x: 18, y: 38, width: 39, height: 43 },
        },
      ],
    },
    reviewNotes: [],
  },
  {
    id: "RPT-2026-0402",
    title: "False alarm: dry paved yard at Kurunegala school",
    description: "Submitted during community drill; yard and tank remain properly sealed.",
    districtId: "kurunegala",
    districtName: "Kurunegala",
    mohArea: "Kurunegala MOH",
    address: "Negombo Road, Kurunegala",
    lat: 7.484,
    lng: 80.3612,
    submittedAt: "2026-12-03T16:15:00+05:30",
    reporterType: "community_volunteer",
    photoUrl: "/mock-photos/clean-courtyard.svg",
    status: "dismissed",
    priority: "low",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-03T16:15:10+05:30",
      isBreedingSiteDetected: false,
      predictedClass: "No Active Breeding Hazard",
      confidence: 0.95,
      overallRiskScore: 10,
      summary: "No standing water or breeding receptacles observed.",
      detections: [],
    },
    reviewNotes: [
      {
        id: "note-402-1",
        author: "PHI T. Herath",
        role: "Public Health Inspector",
        createdAt: "2026-12-03T17:10:00+05:30",
        note: "Drill test image; dismissed.",
      },
    ],
  },
  {
    id: "RPT-2026-0401",
    title: "Canal embankment blockage near Wellawatte Station",
    description: "Stagnant pocket along canal concrete ledge trapping cups and husks.",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "Colombo Municipal Council (D4)",
    address: "Marine Drive, Wellawatte, Colombo 06",
    lat: 6.872,
    lng: 79.858,
    submittedAt: "2026-12-03T09:40:00+05:30",
    reporterType: "citizen",
    photoUrl: "/mock-photos/canal-debris.svg",
    status: "resolved",
    priority: "high",
    assignedUnit: "CMC Canal Maintenance Team",
    cnnAnalysis: {
      modelVersion: "dengue-cnn-v2.4.1",
      processedAt: "2026-12-03T09:40:16+05:30",
      isBreedingSiteDetected: true,
      predictedClass: "Stagnant Canal & Organic Debris",
      confidence: 0.84,
      overallRiskScore: 76,
      summary: "Stagnant canal margin with floating containers.",
      detections: [
        {
          id: "det-15",
          label: "Stagnant Canal Water",
          confidence: 0.84,
          bbox: { x: 8, y: 42, width: 84, height: 42 },
        },
      ],
    },
    reviewNotes: [
      {
        id: "note-401-1",
        author: "CMC Sanitation Supervisor",
        role: "Municipal Vector Unit",
        createdAt: "2026-12-04T10:30:00+05:30",
        note: "Canal pocket flushed and cleared on Dec 04 morning shift.",
      },
    ],
  },
];

const INITIAL_ALERTS: Alert[] = [
  {
    id: "ALT-2026-091",
    title: "Colombo District Exceeds Epidemic Threshold (W49)",
    message:
      "Weekly dengue notifications reached 564 cases (23.8 per 100k), exceeding the 428-case seasonal threshold by 31.8% with 4-week forecast projecting continued escalation.",
    severity: "critical",
    category: "outbreak_threshold",
    status: "active",
    districtId: "colombo",
    districtName: "Colombo",
    mohArea: "CMC D2 & Kolonnawa MOH",
    triggerMetric: "564 weekly cases (+31.8% vs threshold)",
    issuedAt: "2026-12-06T07:00:00+05:30",
    recommendedActions: [
      "Activate daily PHI premise sweeps in CMC D2, Kolonnawa, and Dehiwala.",
      "Prioritize thermal fogging within 200m of confirmed case clusters.",
      "Issue municipal abatement notices to stalled construction sites.",
    ],
  },
  {
    id: "ALT-2026-090",
    title: "Batticaloa Northeast Monsoon Surge Forecast (+27%)",
    message:
      "185 mm 7-day rainfall and 88% humidity are driving a projected 27% increase in Batticaloa incidence over the next 2 weeks.",
    severity: "critical",
    category: "forecast_surge",
    status: "active",
    districtId: "batticaloa",
    districtName: "Batticaloa",
    mohArea: "Batticaloa & Eravur MOH",
    triggerMetric: "185 mm rainfall · +27% forecast surge",
    issuedAt: "2026-12-06T06:45:00+05:30",
    recommendedActions: [
      "Pre-position Bti larvicide stock at Batticaloa RDHS depot.",
      "Clear Kallady tidal sluice and low-lying market drains.",
      "Coordinate school premises inspections ahead of Monday opening.",
    ],
  },
  {
    id: "ALT-2026-089",
    title: "High-Confidence CNN Breeding Cluster in Dematagoda & Kelaniya",
    message:
      "Four citizen photo reports within 48 hours scored > 88% CNN confidence for outdoor tires and flooded construction pits along the Kelani corridor.",
    severity: "critical",
    category: "cnn_high_confidence",
    status: "active",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Kelaniya MOH",
    triggerMetric: "4 CNN alerts ≥ 88% confidence",
    issuedAt: "2026-12-06T09:20:00+05:30",
    recommendedActions: [
      "Dispatch joint Colombo–Gampaha PHI inspection along Baseline & Biyagama Rd.",
      "Verify report RPT-2026-0412 and enforce tire yard clearance.",
    ],
  },
  {
    id: "ALT-2026-088",
    title: "Gampaha Weekly Incidence Approaching Critical Tier",
    message:
      "Observed weekly cases rose to 452 with 4-week forecast projecting 1,920+ cumulative notifications across Kelaniya, Negombo, and Mahara.",
    severity: "high",
    category: "forecast_surge",
    status: "active",
    districtId: "gampaha",
    districtName: "Gampaha",
    mohArea: "Kelaniya & Negombo MOH",
    triggerMetric: "18.5 incidence / 100k · +24% trend",
    issuedAt: "2026-12-05T18:30:00+05:30",
    recommendedActions: [
      "Deploy mobile vector control teams to Negombo boatyards.",
      "Conduct weekend community source-reduction campaign.",
    ],
  },
  {
    id: "ALT-2026-087",
    title: "Kandy Urban Corridor Breeding Site Density Elevated",
    message:
      "Breteau larval index reached 18.0 in Gangawata Korale MOH following 134 mm weekly rainfall.",
    severity: "high",
    category: "breeding_cluster",
    status: "acknowledged",
    districtId: "kandy",
    districtName: "Kandy",
    mohArea: "Gangawata Korale MOH",
    triggerMetric: "Larval Index 18.0 · 248+ weekly cases",
    issuedAt: "2026-12-05T14:15:00+05:30",
    acknowledgedBy: "Dr. H. Wijeratne (RDHS Kandy)",
    acknowledgedAt: "2026-12-05T16:10:00+05:30",
    recommendedActions: [
      "Daily flushing of Peradeniya bus stand and central market drains.",
      "Inspect uncovered household storage barrels in Akurana.",
    ],
  },
  {
    id: "ALT-2026-086",
    title: "Jaffna Peninsula Post-Rain Incidence Uptick",
    message:
      "Predicted weekly cases in Jaffna expected to rise 22% over the next 14 days due to 174 mm accumulated rainfall.",
    severity: "high",
    category: "weather_advisory",
    status: "active",
    districtId: "jaffna",
    districtName: "Jaffna",
    mohArea: "Jaffna & Nallur MOH",
    triggerMetric: "174 mm 7d rain · 21.8 / 100k",
    issuedAt: "2026-12-05T11:00:00+05:30",
    recommendedActions: [
      "Pump stagnant rainwater from Nallur construction basins.",
      "Distribute larvicide packets through Grama Niladhari offices.",
    ],
  },
  {
    id: "ALT-2026-085",
    title: "Ratnapura Gem Pit Breeding Cluster Advisory",
    message:
      "Abandoned gem pits in Kuruwita MOH show larval index 20.2 amid sustained 86% humidity.",
    severity: "high",
    category: "breeding_cluster",
    status: "acknowledged",
    districtId: "ratnapura",
    districtName: "Ratnapura",
    mohArea: "Kuruwita MOH",
    triggerMetric: "Larval Index 20.2",
    issuedAt: "2026-12-04T17:20:00+05:30",
    acknowledgedBy: "Dr. P. Fernando (RDHS Ratnapura)",
    acknowledgedAt: "2026-12-05T08:30:00+05:30",
    recommendedActions: [
      "Apply Bti larvicide to flooded pits and enforce backfilling notices.",
    ],
  },
  {
    id: "ALT-2026-084",
    title: "Kalutara Coastal MOH Divisions Above Seasonal Baseline",
    message:
      "Panadura and Beruwala MOH divisions recorded a 16% week-on-week rise in suspected dengue admissions.",
    severity: "medium",
    category: "outbreak_threshold",
    status: "active",
    districtId: "kalutara",
    districtName: "Kalutara",
    mohArea: "Panadura MOH",
    triggerMetric: "+16% WoW admissions",
    issuedAt: "2026-12-04T13:10:00+05:30",
    recommendedActions: [
      "Verify roadside drain clearance near Panadura market.",
    ],
  },
  {
    id: "ALT-2026-083",
    title: "Galle District Moderate Watch — School Term Inspections",
    message:
      "Incidence remains moderate at 14.1 per 100k, with localized container clusters in Bope-Poddala.",
    severity: "medium",
    category: "breeding_cluster",
    status: "resolved",
    districtId: "galle",
    districtName: "Galle",
    mohArea: "Bope-Poddala MOH",
    triggerMetric: "Larval Index 11.4 (cleared)",
    issuedAt: "2026-12-03T09:00:00+05:30",
    acknowledgedBy: "Dr. C. Abeysekera",
    acknowledgedAt: "2026-12-03T10:15:00+05:30",
    resolvedAt: "2026-12-05T17:00:00+05:30",
    recommendedActions: [
      "Complete follow-up inspection at Karapitiya perimeter site.",
    ],
  },
  {
    id: "ALT-2026-082",
    title: "Kurunegala Reservoir Margin & Urban Drain Watch",
    message:
      "Slight upward forecast (+9%) driven by peri-urban container accumulation.",
    severity: "low",
    category: "weather_advisory",
    status: "acknowledged",
    districtId: "kurunegala",
    districtName: "Kurunegala",
    mohArea: "Kurunegala MOH",
    triggerMetric: "+9% 1-week forecast",
    issuedAt: "2026-12-02T15:40:00+05:30",
    acknowledgedBy: "PHI T. Herath",
    acknowledgedAt: "2026-12-03T09:10:00+05:30",
    recommendedActions: [
      "Continue routine weekly lake margin clearing.",
    ],
  },
];

// Mutable in-session mock store so authority actions persist during browser navigation
let reportsStore: CitizenReport[] = structuredClone(INITIAL_REPORTS);
let alertsStore: Alert[] = structuredClone(INITIAL_ALERTS);
const breedingAreasStore: BreedingArea[] = structuredClone(INITIAL_BREEDING_AREAS);

export function getMockForecasts(params?: { province?: string; riskLevel?: string }): DistrictForecast[] {
  return DISTRICT_FORECASTS.filter((d) => {
    if (params?.province && params.province !== "all" && d.province !== params.province) return false;
    if (params?.riskLevel && params.riskLevel !== "all" && d.riskLevel !== params.riskLevel) return false;
    return true;
  });
}

export function getMockDistrictForecast(districtSlug: string): DistrictForecast | null {
  const normalized = districtSlug.trim().toLowerCase();
  return DISTRICT_FORECASTS.find((d) => d.id === normalized || d.name.toLowerCase() === normalized) ?? null;
}

export function getMockBreedingAreas(params?: {
  districtId?: string;
  habitatType?: string;
  status?: string;
}): BreedingArea[] {
  return breedingAreasStore.filter((b) => {
    if (params?.districtId && params.districtId !== "all" && b.districtId !== params.districtId) return false;
    if (params?.habitatType && params.habitatType !== "all" && b.habitatType !== params.habitatType) return false;
    if (params?.status && params.status !== "all" && b.status !== params.status) return false;
    return true;
  });
}

export function getMockReports(filters?: ReportFilters): CitizenReport[] {
  return reportsStore
    .filter((r) => {
      if (filters?.districtId && filters.districtId !== "all" && r.districtId !== filters.districtId) return false;
      if (filters?.status && filters.status !== "all" && r.status !== filters.status) return false;
      if (filters?.priority && filters.priority !== "all" && r.priority !== filters.priority) return false;
      if (filters?.cnnResult === "positive" && !r.cnnAnalysis.isBreedingSiteDetected) return false;
      if (filters?.cnnResult === "negative" && r.cnnAnalysis.isBreedingSiteDetected) return false;
      if (filters?.search && filters.search.trim().length > 0) {
        const q = filters.search.trim().toLowerCase();
        const hay = `${r.id} ${r.title} ${r.districtName} ${r.mohArea} ${r.address} ${r.cnnAnalysis.predictedClass}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
}

export function getMockReportById(id: string): CitizenReport | null {
  return reportsStore.find((r) => r.id.toLowerCase() === id.toLowerCase()) ?? null;
}

export function mutateMockReportStatus(input: UpdateReportStatusInput): CitizenReport | null {
  const idx = reportsStore.findIndex((r) => r.id === input.id);
  if (idx === -1) return null;

  const existing = reportsStore[idx];
  const updatedNotes = [...existing.reviewNotes];
  if (input.note && input.note.trim().length > 0) {
    updatedNotes.unshift({
      id: `note-${Date.now()}`,
      author: input.author ?? "Health Authority Officer",
      role: "Review Officer",
      createdAt: new Date().toISOString(),
      note: input.note.trim(),
    });
  }

  const updated: CitizenReport = {
    ...existing,
    status: input.status,
    assignedUnit: input.assignedUnit !== undefined ? input.assignedUnit : existing.assignedUnit,
    reviewNotes: updatedNotes,
  };
  reportsStore[idx] = updated;
  return updated;
}

export function getMockAlerts(filters?: AlertFilters): Alert[] {
  return alertsStore
    .filter((a) => {
      if (filters?.severity && filters.severity !== "all" && a.severity !== filters.severity) return false;
      if (filters?.category && filters.category !== "all" && a.category !== filters.category) return false;
      if (filters?.status && filters.status !== "all" && a.status !== filters.status) return false;
      if (filters?.districtId && filters.districtId !== "all" && a.districtId !== filters.districtId) return false;
      if (filters?.search && filters.search.trim().length > 0) {
        const q = filters.search.trim().toLowerCase();
        const hay = `${a.id} ${a.title} ${a.message} ${a.districtName} ${a.mohArea ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime());
}

export function mutateMockAlertStatus(input: UpdateAlertStatusInput): Alert | null {
  const idx = alertsStore.findIndex((a) => a.id === input.id);
  if (idx === -1) return null;

  const existing = alertsStore[idx];
  const nowIso = new Date().toISOString();
  const updated: Alert = {
    ...existing,
    status: input.status,
    acknowledgedBy:
      input.status === "acknowledged" || input.status === "resolved"
        ? input.acknowledgedBy ?? existing.acknowledgedBy ?? "Health Authority Officer"
        : undefined,
    acknowledgedAt:
      input.status === "acknowledged"
        ? nowIso
        : input.status === "active"
          ? undefined
          : existing.acknowledgedAt ?? nowIso,
    resolvedAt: input.status === "resolved" ? nowIso : undefined,
  };
  alertsStore[idx] = updated;
  return updated;
}

export function getMockDashboardSummary(): DashboardSummary {
  const nationalWeeklyCases = DISTRICT_FORECASTS.reduce((sum, d) => sum + d.currentWeeklyCases, 0);
  const previousNationalCases = DISTRICT_FORECASTS.reduce((sum, d) => sum + d.previousWeeklyCases, 0);
  const predicted4WeekNationalCases = DISTRICT_FORECASTS.reduce((sum, d) => sum + d.predicted4WeekCases, 0);
  const predictedNextWeekTotal = DISTRICT_FORECASTS.reduce((sum, d) => sum + d.predictedNextWeekCases, 0);

  const weeklyCasesChangePct =
    Math.round((((nationalWeeklyCases - previousNationalCases) / Math.max(1, previousNationalCases)) * 100) * 10) / 10;
  const predictedChangePct =
    Math.round((((predictedNextWeekTotal - nationalWeeklyCases) / Math.max(1, nationalWeeklyCases)) * 100) * 10) / 10;

  const nationalSeries: ForecastPoint[] = EPI_WEEKS.map((w, idx) => {
    const actualSum = DISTRICT_FORECASTS.reduce((acc, d) => acc + (d.series[idx].actualCases ?? 0), 0);
    const predSum = DISTRICT_FORECASTS.reduce((acc, d) => acc + (d.series[idx].predictedCases ?? 0), 0);
    const lowerSum = DISTRICT_FORECASTS.reduce((acc, d) => acc + (d.series[idx].lowerBound ?? 0), 0);
    const upperSum = DISTRICT_FORECASTS.reduce((acc, d) => acc + (d.series[idx].upperBound ?? 0), 0);
    const thresholdSum = DISTRICT_FORECASTS.reduce((acc, d) => acc + d.series[idx].threshold, 0);
    const avgRainfall = Math.round(
      DISTRICT_FORECASTS.reduce((acc, d) => acc + d.series[idx].rainfallMm, 0) / DISTRICT_FORECASTS.length
    );
    const avgHumidity = Math.round(
      DISTRICT_FORECASTS.reduce((acc, d) => acc + d.series[idx].humidityPct, 0) / DISTRICT_FORECASTS.length
    );

    return {
      epiWeek: w.epiWeek,
      date: w.date,
      actualCases: idx < 12 ? actualSum : undefined,
      predictedCases: idx >= 11 ? predSum : undefined,
      lowerBound: idx >= 12 ? lowerSum : undefined,
      upperBound: idx >= 12 ? upperSum : undefined,
      threshold: thresholdSum,
      rainfallMm: avgRainfall,
      humidityPct: avgHumidity,
      avgTempC: 27.9,
    };
  });

  const sortedDistricts = [...DISTRICT_FORECASTS].sort((a, b) => b.currentWeeklyCases - a.currentWeeklyCases);

  return {
    epiWeek: "Epi Week 49 · 2026",
    lastSyncedAt: "2026-12-06T09:20:00+05:30",
    nationalWeeklyCases,
    weeklyCasesChangePct,
    predicted4WeekNationalCases,
    predictedChangePct,
    criticalDistrictsCount: DISTRICT_FORECASTS.filter((d) => d.riskLevel === "critical").length,
    highRiskDistrictsCount: DISTRICT_FORECASTS.filter(
      (d) => d.riskLevel === "critical" || d.riskLevel === "high"
    ).length,
    pendingReportsCount: reportsStore.filter((r) => r.status === "pending" || r.status === "under_review").length,
    cnnFlaggedReportsCount: reportsStore.filter((r) => r.cnnAnalysis.isBreedingSiteDetected).length,
    activeAlertsCount: alertsStore.filter((a) => a.status === "active").length,
    criticalAlertsCount: alertsStore.filter((a) => a.status === "active" && a.severity === "critical").length,
    nationalSeries,
    topRiskDistricts: sortedDistricts.slice(0, 8),
    recentAlerts: getMockAlerts().filter((a) => a.status !== "resolved").slice(0, 5),
    recentReports: getMockReports().slice(0, 4),
  };
}

export const SRI_LANKA_PROVINCES: Province[] = [
  "Western",
  "Central",
  "Southern",
  "Northern",
  "Eastern",
  "North Western",
  "North Central",
  "Uva",
  "Sabaragamuwa",
];

export const DISTRICT_OPTIONS = DISTRICT_FORECASTS.map((d) => ({
  id: d.id,
  name: d.name,
  province: d.province,
})).sort((a, b) => a.name.localeCompare(b.name));

