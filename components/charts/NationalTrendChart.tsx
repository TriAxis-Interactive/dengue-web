"use client";

import * as React from "react";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { ForecastPoint } from "@/types";

interface ChartDatum extends ForecastPoint {
  ciBase?: number;
  ciRange?: number;
}

export function NationalTrendChart({ series }: { series: ForecastPoint[] }) {
  const data: ChartDatum[] = React.useMemo(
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

  const avgThreshold = series[0]?.threshold ?? 2400;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>National Dengue Incidence &amp; 4-Week Forecast</CardTitle>
            <CardDescription>
              12-week observed cases (W38–W49) and backend 4-week projection (W50–W01) with 95% confidence band
            </CardDescription>
          </div>
          <span className="rounded bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 tabular-nums">
            Threshold: {formatNumber(avgThreshold)} / wk
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[310px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="epiWeek"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={{ stroke: "#CBD5E1" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatNumber(v)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  borderRadius: "8px",
                  fontSize: "12px",
                  boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
                }}
                formatter={(value: unknown, name: string) => {
                  if (name === "ciBase" || name === "ciRange") return [null, null];
                  const num = typeof value === "number" ? formatNumber(value) : String(value);
                  return [num, name];
                }}
                labelFormatter={(label, payload) => {
                  const pt = payload?.[0]?.payload as ChartDatum | undefined;
                  if (!pt) return String(label);
                  const ciText =
                    pt.lowerBound !== undefined && pt.upperBound !== undefined
                      ? ` · 95% CI: ${formatNumber(pt.lowerBound)}–${formatNumber(pt.upperBound)}`
                      : "";
                  return `${pt.epiWeek} (${pt.date})${ciText}`;
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <ReferenceLine
                y={avgThreshold}
                stroke="#DC2626"
                strokeDasharray="4 4"
                label={{
                  value: "National Threshold",
                  position: "insideTopRight",
                  fill: "#DC2626",
                  fontSize: 10,
                }}
              />
              <Area
                type="monotone"
                dataKey="ciBase"
                stackId="ci"
                stroke="none"
                fill="transparent"
                legendType="none"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="ciRange"
                stackId="ci"
                stroke="none"
                fill="#0E7490"
                fillOpacity={0.16}
                name="95% Confidence Band"
                isAnimationActive={false}
              />
              <Bar
                dataKey="actualCases"
                name="Observed Cases"
                fill="#0F3D5E"
                radius={[4, 4, 0, 0]}
                barSize={22}
              />
              <Line
                type="monotone"
                dataKey="predictedCases"
                name="Predicted Cases"
                stroke="#EA580C"
                strokeWidth={2.5}
                strokeDasharray="5 4"
                dot={{ r: 3.5, fill: "#EA580C", strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

