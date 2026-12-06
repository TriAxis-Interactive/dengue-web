"use client";

import * as React from "react";
import { Cpu, Eye, EyeOff, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, formatDateTime } from "@/lib/utils";
import type { CnnAnalysis } from "@/types";

export function CnnImageViewer({
  photoUrl,
  title,
  analysis,
}: {
  photoUrl: string;
  title: string;
  analysis: CnnAnalysis;
}) {
  const [showOverlay, setShowOverlay] = React.useState(true);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              Field Photo &amp; Automated CNN Screening
            </CardTitle>
            <CardDescription>
              Read-only screening output from backend ({analysis.modelVersion}) · Processed{" "}
              {formatDateTime(analysis.processedAt)}
            </CardDescription>
          </div>
          {analysis.detections.length > 0 ? (
            <Button
              type="button"
              variant={showOverlay ? "default" : "outline"}
              size="sm"
              onClick={() => setShowOverlay((v) => !v)}
            >
              {showOverlay ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showOverlay ? "Hide CNN Boxes" : "Show CNN Boxes"}
            </Button>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="relative aspect-[800/540] w-full overflow-hidden rounded-lg border bg-slate-900">
          <img src={photoUrl} alt={title} className="h-full w-full object-cover" />

          {showOverlay &&
            analysis.detections.map((det) => {
              const isHighlighted = hoveredId === det.id;
              return (
                <div
                  key={det.id}
                  onMouseEnter={() => setHoveredId(det.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    left: `${det.bbox.x}%`,
                    top: `${det.bbox.y}%`,
                    width: `${det.bbox.width}%`,
                    height: `${det.bbox.height}%`,
                  }}
                  className={cn(
                    "absolute rounded border-2 transition-all",
                    isHighlighted
                      ? "border-amber-300 bg-amber-400/20 shadow-[0_0_0_2px_rgba(251,191,36,0.45)]"
                      : "border-red-500 bg-red-500/10"
                  )}
                >
                  <span
                    className={cn(
                      "absolute -top-6 left-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] font-semibold text-white shadow",
                      isHighlighted ? "bg-amber-600" : "bg-red-600"
                    )}
                  >
                    {det.label} ({Math.round(det.confidence * 100)}%)
                  </span>
                </div>
              );
            })}
        </div>

        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 rounded-md border p-3.5",
            analysis.isBreedingSiteDetected
              ? "border-red-200 bg-red-50/70"
              : "border-emerald-200 bg-emerald-50/70"
          )}
        >
          <div className="flex items-start gap-2.5">
            {analysis.isBreedingSiteDetected ? (
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
            ) : (
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            )}
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {analysis.predictedClass} · {Math.round(analysis.confidence * 100)}% confidence
              </p>
              <p className="mt-0.5 text-xs text-slate-700">{analysis.summary}</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-white tabular-nums">
            Risk Score: {analysis.overallRiskScore}/100
          </Badge>
        </div>

        {analysis.detections.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Detected Regions ({analysis.detections.length}) — hover to highlight
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {analysis.detections.map((det) => (
                <div
                  key={det.id}
                  onMouseEnter={() => setHoveredId(det.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2 text-xs transition-colors cursor-default",
                    hoveredId === det.id ? "border-amber-400 bg-amber-50/60" : "bg-slate-50/70"
                  )}
                >
                  <span className="font-medium text-slate-800">{det.label}</span>
                  <span className="font-semibold tabular-nums text-red-700">
                    {Math.round(det.confidence * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

