"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, User } from "lucide-react";
import { DynamicMiniLocationMap } from "@/components/maps/MapWrappers";
import { CnnImageViewer } from "@/components/reports/CnnImageViewer";
import { CnnLabelReviewPanel } from "@/components/reports/CnnLabelReviewPanel";
import { ReportStatusPanel } from "@/components/reports/ReportStatusPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartSkeleton,
  EmptyState,
  ErrorState,
  PageHeader,
  PriorityBadge,
  ReportStatusBadge,
} from "@/components/ui/state-views";
import { useReportDetail } from "@/lib/queries";
import { formatDateTime } from "@/lib/utils";

export default function CitizenReportDetailPage() {
  const params = useParams<{ id: string }>();
  const reportId = params?.id ?? "";

  const { data: report, isLoading, isError, error, refetch } = useReportDetail(reportId);

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
          <Link href="/reports">
            <ArrowLeft className="h-4 w-4" /> Back to Citizen Reports
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ChartSkeleton height="h-[420px]" />
          </div>
          <div className="lg:col-span-5">
            <ChartSkeleton height="h-[420px]" />
          </div>
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load citizen report"
          message={error?.message}
          onRetry={() => refetch()}
        />
      ) : !report ? (
        <EmptyState
          title="Citizen report not found"
          description={`No report matching ID "${reportId}" exists.`}
        />
      ) : (
        <>
          <PageHeader
            title={report.title}
            description={`${report.districtName} District · ${report.mohArea}`}
            badge={
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono bg-white">
                  {report.id}
                </Badge>
                <PriorityBadge priority={report.priority} />
                <ReportStatusBadge status={report.status} />
              </div>
            }
            actions={
              <Button asChild variant="outline" size="sm">
                <Link href={`/forecast/${report.districtId}`}>View {report.districtName} Forecast</Link>
              </Button>
            }
          />

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left column: Photo + CNN bounding boxes + Mini map */}
            <div className="lg:col-span-7 space-y-6">
              <CnnImageViewer
                photoUrl={report.photoUrl}
                title={report.title}
                analysis={report.cnnAnalysis}
              />

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-red-600" />
                    Submission GPS Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <DynamicMiniLocationMap lat={report.lat} lng={report.lng} label={report.address} />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>{report.address}</span>
                    <span className="font-mono tabular-nums">
                      {report.lat.toFixed(5)}°N, {report.lng.toFixed(5)}°E
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right column: Field details + Authority status actions */}
            <div className="lg:col-span-5 space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Field Submission Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="text-slate-700 leading-relaxed">{report.description}</p>
                  <div className="space-y-2 rounded-md border bg-slate-50/70 p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" /> Submitted
                      </span>
                      <span className="font-medium text-foreground">{formatDateTime(report.submittedAt)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="h-3.5 w-3.5" /> Source
                      </span>
                      <span className="font-medium capitalize text-foreground">
                        {report.reporterType.replace("_", " ")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">MOH Division</span>
                      <span className="font-medium text-foreground">{report.mohArea}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <CnnLabelReviewPanel
                report={report}
                modelLabel={report.cnnAnalysis.predictedClass}
                modelConfidence={report.cnnAnalysis.confidence}
                alreadyReviewed={report.reviewNotes.some((n) => n.id.startsWith("hitl-"))}
              />

              <ReportStatusPanel report={report} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

