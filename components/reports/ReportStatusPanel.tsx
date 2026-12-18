"use client";

import * as React from "react";
import { CheckCircle2, ClipboardCheck, Loader2, Send, ShieldCheck, Truck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ReportStatusBadge } from "@/components/ui/state-views";
import { isMockMode } from "@/lib/api";
import { showLocalOnlyTriageFields } from "@/lib/live-triage-fields";
import { useUpdateReportStatus } from "@/lib/queries";
import { formatDateTime } from "@/lib/utils";
import type { CitizenReport, ReportStatus } from "@/types";

const STATUS_ACTIONS: {
  status: ReportStatus;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "default" | "outline" | "destructive" | "secondary" | "ghost";
}[] = [
  { status: "under_review", label: "Under Review", icon: ClipboardCheck, variant: "outline" },
  { status: "verified", label: "Verify Hazard", icon: ShieldCheck, variant: "default" },
  { status: "action_dispatched", label: "Dispatch PHI", icon: Truck, variant: "secondary" },
  { status: "resolved", label: "Mark Resolved", icon: CheckCircle2, variant: "outline" },
  { status: "dismissed", label: "Dismiss", icon: XCircle, variant: "ghost" },
];

export function ReportStatusPanel({ report }: { report: CitizenReport }) {
  const [assignedUnit, setAssignedUnit] = React.useState(report.assignedUnit ?? "");
  const [note, setNote] = React.useState("");
  const [savedBanner, setSavedBanner] = React.useState<string | null>(null);

  const mutation = useUpdateReportStatus();
  const live = !isMockMode();
  const showLocalFields = showLocalOnlyTriageFields(live);
  const actions = live
    ? STATUS_ACTIONS.filter((action) => action.status !== "action_dispatched")
    : STATUS_ACTIONS;

  React.useEffect(() => {
    setAssignedUnit(report.assignedUnit ?? "");
  }, [report.assignedUnit]);

  const handleStatusUpdate = (nextStatus: ReportStatus) => {
    setSavedBanner(null);
    mutation.mutate(
      {
        id: report.id,
        status: nextStatus,
        assignedUnit: assignedUnit.trim() || undefined,
        note: note.trim() || undefined,
      },
      {
        onSuccess: (updated) => {
          setNote("");
          setSavedBanner(`Status updated to "${updated.status.replace("_", " ")}".`);
        },
      }
    );
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle>Authority Triage &amp; Dispatch</CardTitle>
            <CardDescription>Verify CNN screening, assign a PHI squad, and log inspection notes</CardDescription>
          </div>
          <ReportStatusBadge status={report.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {showLocalFields ? (
        <div className="space-y-1.5">
          <label htmlFor="assigned-unit" className="text-xs font-medium text-slate-700">
            Assigned PHI / MOH Field Unit
          </label>
          <Input
            id="assigned-unit"
            value={assignedUnit}
            onChange={(e) => setAssignedUnit(e.target.value)}
            placeholder="e.g., CMC Vector Control Squad B"
          />
        </div>
        ) : null}

        {showLocalFields ? (
        <div className="space-y-1.5">
          <label htmlFor="review-note" className="text-xs font-medium text-slate-700">
            Official Inspection / Action Note
          </label>
          <textarea
            id="review-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add abatement instructions, larvicide directive, or verification remark..."
            className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        ) : null}

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700">Update Workflow Status</p>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => {
              const Icon = action.icon;
              const isCurrent = report.status === action.status;
              return (
                <Button
                  key={action.status}
                  type="button"
                  size="sm"
                  variant={action.variant}
                  disabled={mutation.isPending}
                  onClick={() => handleStatusUpdate(action.status)}
                  className={isCurrent ? "ring-2 ring-primary ring-offset-1" : undefined}
                >
                  {mutation.isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                  {action.label}
                </Button>
              );
            })}
          </div>
        </div>

        {!live && note.trim().length > 0 ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={mutation.isPending}
            onClick={() => handleStatusUpdate(report.status)}
            className="w-full"
          >
            <Send className="h-3.5 w-3.5" /> Save Note Without Changing Status
          </Button>
        ) : null}

        {savedBanner ? (
          <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            {savedBanner}
          </p>
        ) : null}

        {mutation.isError ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
            Failed to update status: {mutation.error.message}
          </p>
        ) : null}

        <div className="border-t pt-4">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Review Audit Log ({report.reviewNotes.length})
          </p>
          {report.reviewNotes.length === 0 ? (
            <p className="text-xs text-muted-foreground">No authority notes recorded yet.</p>
          ) : (
            <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
              {report.reviewNotes.map((entry) => (
                <div key={entry.id} className="rounded-md border bg-slate-50/70 p-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800">{entry.author}</span>
                    <span className="text-[11px] text-muted-foreground">{formatDateTime(entry.createdAt)}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{entry.role}</p>
                  <p className="mt-1 text-slate-700">{entry.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

