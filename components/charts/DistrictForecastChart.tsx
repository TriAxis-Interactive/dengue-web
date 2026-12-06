"use client";

import * as React from "react";
import { CloudRain } from "lucide-react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { ForecastPoint } from "@/types";

interface DistrictChartDatum extends ForecastPoint {
  ciBase?: number;
  ciRange?: number;
}

export function DistrictForecastChart({
  districtName,
  series,
}: {
  districtName: string;
  series: ForecastPoint[];
}) {
  const [showRainfall, setShowRainfall] = React.useState(true);

  const data: DistrictChartDatum[] = React.useMemo(
    () =>
      series.map((p) => ({
        ...p,
        ciBase: p.lowerBound,
        ciRange:
          p.lowerBound !== undefined && p.upperBound !== undefined
            ? Math.max(0, p.upperBound - p.lowerBound)
            : undefined,
      })),
    [series]
  );

  const threshold = series[0]?.threshold ?? 100;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>{districtName} Weekly Cases &amp; Forecast Trajectory</CardTitle>
            <CardDescription>
              Observed epidemiological notifications vs. 4-week backend prediction with epidemic threshold
            </CardDescription>
          </div>
          <Button
            type="button"
            variant={showRainfall ? "secondary" : "outline"}
            size="sm"
            onClick={() => setShowRainfall((v) => !v)}
          >
            <CloudRain className="h-3.5 w-3.5" />
            {showRainfall ? "Hide Rainfall" : "Overlay Rainfall"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 14, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="epiWeek"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={{ stroke: "#CBD5E1" }}
                tickLine={false}
              />
              <YAxis
                yAxisId="cases"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatNumber(v)}
              />
              {showRainfall ? (
                <YAxis
                  yAxisId="rain"
                  orientation="right"
                  tick={{ fontSize: 11, fill: "#0284C7" }}
                  axisLine={false}
                  tickLine={false}
                  unit="mm"
                />
              ) : null}
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value: unknown, name: string) => {
                  if (name === "ciBase" || name === "ciRange") return [null, null];
                  if (name === "Rainfall (mm)") return [`${value} mm`, name];
                  const num = typeof value === "number" ? formatNumber(value) : String(value);
                  return [num, name];
                }}
                labelFormatter={(label, payload) => {
                  const pt = payload?.[0]?.payload as DistrictChartDatum | undefined;
                  if (!pt) return String(label);
                  const ci =
                    pt.lowerBound !== undefined && pt.upperBound !== undefined
                      ? ` · CI: ${formatNumber(pt.lowerBound)}–${formatNumber(pt.upperBound)}`
                      : "";
                  return `${pt.epiWeek} (${pt.date})${ci}`;
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <ReferenceLine
                yAxisId="cases"
                y={threshold}
                stroke="#DC2626"
                strokeDasharray="4 4"
                label={{
                  value: `Threshold (${formatNumber(threshold)})`,
                  position: "insideTopRight",
                  fill: "#DC2626",
                  fontSize: 10,
                }}
              />
              {showRainfall ? (
                <Bar
                  yAxisId="rain"
                  dataKey="rainfallMm"
                  name="Rainfall (mm)"
                  fill="#38BDF8"
                  fillOpacity={0.35}
                  radius={[3, 3, 0, 0]}
                  barSize={14}
                />
              ) : null}
              <Area
                yAxisId="cases"
                type="monotone"
                dataKey="ciBase"
                stackId="ci"
                stroke="none"
                fill="transparent"
                legendType="none"
                isAnimationActive={false}
              />
              <Area
                yAxisId="cases"
                type="monotone"
                dataKey="ciRange"
                stackId="ci"
                stroke="none"
                fill="#0E7490"
                fillOpacity={0.18}
                name="95% Confidence Band"
                isAnimationActive={false}
              />
              <Line
                yAxisId="cases"
                type="monotone"
                dataKey="actualCases"
                name="Observed Cases"
                stroke="#0F3D5E"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#0F3D5E" }}
              />
              <Line
                yAxisId="cases"
                type="monotone"
                dataKey="predictedCases"
                name="Predicted Cases"
                stroke="#EA580C"
                strokeWidth={2.5}
                strokeDasharray="5 4"
                dot={{ r: 3.5, fill: "#EA580C" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

