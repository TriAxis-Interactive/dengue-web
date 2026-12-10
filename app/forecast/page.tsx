"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpDown, CloudRain, Map as MapIcon, Search, TrendingUp } from "lucide-react";
import { DistrictComparisonChart } from "@/components/charts/DistrictComparisonChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ChartSkeleton,
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
  PageHeader,
  RiskBadge,
  StatCard,
  TableSkeleton,
} from "@/components/ui/state-views";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SRI_LANKA_PROVINCES } from "@/lib/mock-data";
import { useForecasts } from "@/lib/queries";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/lib/utils";
import type { RiskLevel } from "@/types";

type SortKey = "currentWeeklyCases" | "predicted4WeekCases" | "incidencePer100k" | "trendPct" | "name";

export default function ForecastPage() {
  const [search, setSearch] = React.useState("");
  const [province, setProvince] = React.useState("all");
  const [riskLevel, setRiskLevel] = React.useState<RiskLevel | "all">("all");
  const [horizon, setHorizon] = React.useState<"1w" | "4w">("4w");
  const [sortKey, setSortKey] = React.useState<SortKey>("currentWeeklyCases");
  const [sortAsc, setSortAsc] = React.useState(false);

  const { data, isLoading, isError, error, refetch } = useForecasts();

  const filtered = React.useMemo(() => {
    if (!data) return [];
    return data
      .filter((d) => {
        if (province !== "all" && d.province !== province) return false;
        if (riskLevel !== "all" && d.riskLevel !== riskLevel) return false;
        if (search.trim()) {
          const q = search.trim().toLowerCase();
          if (!d.name.toLowerCase().includes(q) && !d.province.toLowerCase().includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dir = sortAsc ? 1 : -1;
        if (sortKey === "name") return dir * a.name.localeCompare(b.name);
        return dir * (a[sortKey] - b[sortKey]);
      });
  }, [data, province, riskLevel, search, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(key === "name");
    }
  };

  const totalObserved = filtered.reduce((acc, d) => acc + d.currentWeeklyCases, 0);
  const totalPredicted = filtered.reduce(
    (acc, d) => acc + (horizon === "4w" ? d.predicted4WeekCases : d.predictedNextWeekCases),
    0
  );
  const criticalCount = filtered.filter((d) => d.riskLevel === "very_high").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="District Dengue Forecasts"
        description="1-week and 4-week predictions served by the FastAPI backend across all 26 Sri Lanka health divisions."
        actions={
          <>
            <Tabs value={horizon} onValueChange={(v) => setHorizon(v as "1w" | "4w")}>
              <TabsList>
                <TabsTrigger value="1w">1-Week Horizon</TabsTrigger>
                <TabsTrigger value="4w">4-Week Horizon</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button asChild variant="outline" size="sm">
              <Link href="/maps/incidents">
                <MapIcon className="h-4 w-4" /> View Forecast Map
              </Link>
            </Button>
          </>
        }
      />

      {/* Filter Bar */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search district or province..."
              className="pl-8"
            />
          </div>

          <Select value={province} onValueChange={setProvince}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Provinces" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All 9 Provinces</SelectItem>
              {SRI_LANKA_PROVINCES.map((p) => (
                <SelectItem key={p} value={p}>
                  {p} Province
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={riskLevel} onValueChange={(v) => setRiskLevel(v as RiskLevel | "all")}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All Risk Tiers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Tiers</SelectItem>
              <SelectItem value="very_high">Very high</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          {(search || province !== "all" || riskLevel !== "all") ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch("");
                setProvince("all");
                setRiskLevel("all");
              }}
            >
              Reset
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-6">
          <LoadingCardsSkeleton count={3} />
          <ChartSkeleton />
          <TableSkeleton rows={8} />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No districts match your filters"
          description="Try clearing your search query, province, or risk level selection."
          actionLabel="Reset All Filters"
          onAction={() => {
            setSearch("");
            setProvince("all");
            setRiskLevel("all");
          }}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Filtered Districts"
              value={filtered.length}
              subtitle={`${criticalCount} in very-high tier`}
              icon={TrendingUp}
            />
            <StatCard
              label="Observed Weekly Cases (W49)"
              value={formatNumber(totalObserved)}
              subtitle="Across selected districts"
              tone="default"
            />
            <StatCard
              label={horizon === "4w" ? "Predicted 4-Week Total" : "Predicted Next-Week Total"}
              value={formatNumber(totalPredicted)}
              subtitle="Backend model projection"
              tone="teal"
            />
          </div>

          <DistrictComparisonChart districts={filtered} horizon={horizon} />

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => toggleSort("name")}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        District <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead>Province</TableHead>
                    <TableHead className="text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("currentWeeklyCases")}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        Observed (W49) <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead className="text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("predicted4WeekCases")}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        {horizon === "4w" ? "4-Wk Forecast" : "Next Wk Forecast"}{" "}
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead className="text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("incidencePer100k")}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        Incidence / 100k <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead className="text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("trendPct")}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        Trend <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead className="text-right">7d Rain</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead className="text-right">Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((d) => (
                    <TableRow key={d.id}>
                      <TableCell className="font-semibold text-foreground">{d.name}</TableCell>
                      <TableCell className="text-muted-foreground">{d.province}</TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatNumber(d.currentWeeklyCases)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums text-orange-700">
                        {formatNumber(horizon === "4w" ? d.predicted4WeekCases : d.predictedNextWeekCases)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatDecimal(d.incidencePer100k)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {formatSignedPercent(d.trendPct)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <CloudRain className="h-3 w-3 text-sky-600" />
                          {d.rainfall7dMm} mm
                        </span>
                      </TableCell>
                      <TableCell>
                        <RiskBadge level={d.riskLevel} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/forecast/${d.id}`}>Inspect</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

