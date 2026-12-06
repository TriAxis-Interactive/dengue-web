"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ForecastPoint } from "@/types";

export function WeatherCorrelationChart({
  districtName,
  series,
}: {
  districtName: string;
  series: ForecastPoint[];
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>{districtName} Meteorological Covariates</CardTitle>
        <CardDescription>Weekly accumulated rainfall (mm) and mean relative humidity (%)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={series} margin={{ top: 10, right: 10, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="epiWeek"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={{ stroke: "#CBD5E1" }}
                tickLine={false}
              />
              <YAxis
                yAxisId="rain"
                tick={{ fontSize: 11, fill: "#0284C7" }}
                axisLine={false}
                tickLine={false}
                unit="mm"
              />
              <YAxis
                yAxisId="humidity"
                orientation="right"
                domain={[50, 100]}
                tick={{ fontSize: 11, fill: "#0E7490" }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "4px" }} />
              <Bar
                yAxisId="rain"
                dataKey="rainfallMm"
                name="Rainfall (mm)"
                fill="#0284C7"
                fillOpacity={0.7}
                radius={[3, 3, 0, 0]}
                barSize={16}
              />
              <Line
                yAxisId="humidity"
                type="monotone"
                dataKey="humidityPct"
                name="Relative Humidity (%)"
                stroke="#0E7490"
                strokeWidth={2}
                dot={{ r: 2.5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

