"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { DistrictForecast } from "@/types";

export function DistrictComparisonChart({
  districts,
  horizon = "1w",
}: {
  districts: DistrictForecast[];
  horizon?: "1w" | "4w";
}) {
  const router = useRouter();

  const chartData = React.useMemo(
    () =>
      [...districts]
        .sort((a, b) => b.currentWeeklyCases - a.currentWeeklyCases)
        .slice(0, 10)
        .map((d) => ({
          id: d.id,
          name: d.name,
          observed: d.currentWeeklyCases,
          predicted: horizon === "4w" ? Math.round(d.predicted4WeekCases / 4) : d.predictedNextWeekCases,
        })),
    [districts, horizon]
  );

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Top 10 Districts — Current vs. Predicted Weekly Burden</CardTitle>
        <CardDescription>
          Click any bar group to open district-level forecast and weather covariates (
          {horizon === "4w" ? "4-week weekly average" : "next-week prediction"})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 6, right: 20, left: 20, bottom: 6 }}
              onClick={(state) => {
                const clickedId = (state?.activePayload?.[0]?.payload as { id?: string } | undefined)?.id;
                if (clickedId) {
                  router.push(`/forecast/${clickedId}`);
                }
              }}
              className="cursor-pointer"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatNumber(v)}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={96}
                tick={{ fontSize: 12, fill: "#1E293B", fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value: unknown, name: string) => [
                  typeof value === "number" ? formatNumber(value) : String(value),
                  name,
                ]}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "6px" }} />
              <Bar dataKey="observed" name="Observed (W49)" fill="#0F3D5E" radius={[0, 3, 3, 0]} barSize={10} />
              <Bar
                dataKey="predicted"
                name={horizon === "4w" ? "Predicted (4W Avg)" : "Predicted (Next Wk)"}
                fill="#EA580C"
                radius={[0, 3, 3, 0]}
                barSize={10}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

