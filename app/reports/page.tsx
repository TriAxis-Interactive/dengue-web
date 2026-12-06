"use client";

import * as React from "react";
import Link from "next/link";
import { Camera, Cpu, LayoutGrid, List, Map as MapIcon, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
  PageHeader,
  PriorityBadge,
  ReportStatusBadge,
  StatCard,
  TableSkeleton,
} from "@/components/ui/state-views";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DISTRICT_OPTIONS } from "@/lib/mock-data";
import { useReports } from "@/lib/queries";
import { formatRelativeTime } from "@/lib/utils";
import type { ReportPriority, ReportStatus } from "@/types";

export default function CitizenReportsPage() {
  const [search, setSearch] = React.useState("");
  const [districtId, setDistrictId] = React.useState("all");
  const [status, setStatus] = React.useState<ReportStatus | "all">("all");
  const [priority, setPriority] = React.useState<ReportPriority | "all">("all");
  const [cnnResult, setCnnResult] = React.useState<"all" | "positive" | "negative">("all");
  const [viewMode, setViewMode] = React.useState<"table" | "grid">("table");

  const { data, isLoading, isError, error, refetch } = useReports({
    search,
    districtId,
    status,
    priority,
    cnnResult,
  });

  const totalCount = data?.length ?? 0;
  const pendingCount = data?.filter((r) => r.status === "pending" || r.status === "under_review").length ?? 0;
  const cnnFlaggedCount = data?.filter((r) => r.cnnAnalysis.isBreedingSiteDetected).length ?? 0;
  const dispatchedCount = data?.filter((r) => r.status === "action_dispatched").length ?? 0;

  const resetFilters = () => {
    setSearch("");
    setDistrictId("all");
    setStatus("all");
    setPriority("all");
    setCnnResult("all");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Citizen Photo Reports"
        description="Inspect field photos uploaded from the mobile app, review backend CNN screening overlays, and dispatch PHI teams."
        actions={
          <>
            <div className="inline-flex rounded-md border bg-card p-0.5">
              <Button
                type="button"
                size="sm"
                variant={viewMode === "table" ? "secondary" : "ghost"}
                onClick={() => setViewMode("table")}
                className="h-7 px-2.5 text-xs"
              >
                <List className="h-3.5 w-3.5" /> Table
              </Button>
              <Button
                type="button"
                size="sm"
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                onClick={() => setViewMode("grid")}
                className="h-7 px-2.5 text-xs"
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Cards
              </Button>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/maps/reports">
                <MapIcon className="h-4 w-4" /> Reports Map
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
              placeholder="Search report ID, MOH area, or CNN label..."
              className="pl-8"
            />
          </div>

          <Select value={districtId} onValueChange={setDistrictId}>
            <SelectTrigger className="w-[155px]">
              <SelectValue placeholder="All Districts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {DISTRICT_OPTIONS.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={(v) => setStatus(v as ReportStatus | "all")}>
            <SelectTrigger className="w-[165px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending Review</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="verified">Verified Hazard</SelectItem>
              <SelectItem value="action_dispatched">PHI Dispatched</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="dismissed">Dismissed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={cnnResult} onValueChange={(v) => setCnnResult(v as "all" | "positive" | "negative")}>
            <SelectTrigger className="w-[175px]">
              <SelectValue placeholder="CNN Screening" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All CNN Results</SelectItem>
              <SelectItem value="positive">Breeding Site Detected</SelectItem>
              <SelectItem value="negative">No Active Hazard</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priority} onValueChange={(v) => setPriority(v as ReportPriority | "all")}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="All Priorities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          {(search || districtId !== "all" || status !== "all" || priority !== "all" || cnnResult !== "all") ? (
            <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
              Reset
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-6">
          <LoadingCardsSkeleton count={4} />
          <TableSkeleton rows={6} />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          title="No citizen reports found"
          description="No photo reports match the active search and filter criteria."
          icon={Camera}
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Matching Reports" value={totalCount} icon={Camera} />
            <StatCard label="Awaiting Triage" value={pendingCount} tone="warning" />
            <StatCard label="CNN Breeding Positive" value={cnnFlaggedCount} icon={Cpu} tone="critical" />
            <StatCard label="PHI Dispatched" value={dispatchedCount} tone="teal" />
          </div>

          {viewMode === "table" ? (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Photo</TableHead>
                      <TableHead>Report</TableHead>
                      <TableHead>District / MOH</TableHead>
                      <TableHead>CNN Screening</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <img
                            src={r.photoUrl}
                            alt={r.title}
                            className="h-12 w-18 rounded border object-cover bg-slate-100"
                          />
                        </TableCell>
                        <TableCell className="max-w-[260px]">
                          <Link href={`/reports/${r.id}`} className="font-mono text-xs font-semibold text-primary hover:underline">
                            {r.id}
                          </Link>
                          <p className="truncate text-xs font-medium text-foreground">{r.title}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-xs font-medium text-foreground">{r.districtName}</p>
                          <p className="text-[11px] text-muted-foreground">{r.mohArea}</p>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-foreground">{r.cnnAnalysis.predictedClass}</p>
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                                <div
                                  className={`h-full ${
                                    r.cnnAnalysis.isBreedingSiteDetected ? "bg-red-600" : "bg-emerald-600"
                                  }`}
                                  style={{ width: `${Math.round(r.cnnAnalysis.confidence * 100)}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-semibold tabular-nums">
                                {Math.round(r.cnnAnalysis.confidence * 100)}%
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <PriorityBadge priority={r.priority} />
                        </TableCell>
                        <TableCell>
                          <ReportStatusBadge status={r.status} />
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                          {formatRelativeTime(r.submittedAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="outline" size="sm">
                            <Link href={`/reports/${r.id}`}>Review</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((r) => (
                <Card key={r.id} className="overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <img src={r.photoUrl} alt={r.title} className="h-full w-full object-cover" />
                    <div className="absolute left-2.5 top-2.5">
                      <PriorityBadge priority={r.priority} />
                    </div>
                    <div className="absolute right-2.5 top-2.5">
                      <ReportStatusBadge status={r.status} />
                    </div>
                  </div>
                  <CardContent className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold text-primary">{r.id}</span>
                        <span className="text-muted-foreground">{formatRelativeTime(r.submittedAt)}</span>
                      </div>
                      <p className="text-sm font-semibold leading-snug text-foreground line-clamp-2">{r.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.districtName} · {r.mohArea}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t pt-3">
                      <Badge variant="outline" className="text-[11px] tabular-nums">
                        <Cpu className="h-3 w-3" /> {Math.round(r.cnnAnalysis.confidence * 100)}%
                      </Badge>
                      <Button asChild size="sm">
                        <Link href={`/reports/${r.id}`}>Inspect Report</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

