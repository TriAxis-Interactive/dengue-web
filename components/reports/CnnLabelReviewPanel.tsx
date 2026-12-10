"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { submitCnnLabelReview } from "@/lib/api";
import type { OpenApiCnnLabel } from "@/lib/report-adapter";
import type { CitizenReport } from "@/types/domain";

const LABELS: { value: OpenApiCnnLabel; label: string }[] = [
  { value: "breeding_likely", label: "Breeding likely" },
  { value: "breeding_unlikely", label: "Breeding unlikely" },
  { value: "uncertain", label: "Uncertain" },
  { value: "invalid_image", label: "Invalid image" },
];

const VALID_LABELS = new Set<string>(LABELS.map((o) => o.value));

function parseCnnLabel(value: string | undefined): OpenApiCnnLabel | undefined {
  if (!value || !VALID_LABELS.has(value)) return undefined;
  return value as OpenApiCnnLabel;
}

export function CnnLabelReviewPanel({
  report,
  modelLabel,
  modelConfidence,
  alreadyReviewed,
}: {
  report: CitizenReport;
  modelLabel?: string;
  modelConfidence?: number;
  alreadyReviewed?: boolean;
}) {
  const qc = useQueryClient();
  const knownModelLabel = parseCnnLabel(modelLabel);
  const [selected, setSelected] = useState<OpenApiCnnLabel>(
    knownModelLabel ?? "uncertain"
  );
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(Boolean(alreadyReviewed));

  const mutation = useMutation({
    mutationFn: () =>
      submitCnnLabelReview(report.id, {
        correctedLabel: selected,
        action:
          knownModelLabel !== undefined && selected === knownModelLabel
            ? "confirm"
            : "relabel",
        notes: notes.trim() || undefined,
        reviewer: "web_authority",
      }),
    onSuccess: () => {
      setDone(true);
      qc.invalidateQueries({ queryKey: ["report", report.id] });
      qc.invalidateQueries({ queryKey: ["reports"] });
    },
  });

  if (done) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            CNN label reviewed
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Correction saved for ML retraining export.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Tag className="h-4 w-4 text-amber-600" />
          HITL CNN label review
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p className="text-muted-foreground">
          Model:{" "}
          <span className="font-medium text-foreground">
            {knownModelLabel ?? (modelLabel ? `${modelLabel} (unrecognized)` : "—")}
          </span>
          {typeof modelConfidence === "number"
            ? ` · ${Math.round(modelConfidence * 100)}%`
            : null}
        </p>
        <div className="grid gap-2">
          {LABELS.map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 ${
                selected === opt.value ? "border-amber-500 bg-amber-50" : "bg-white"
              }`}
            >
              <input
                type="radio"
                name="cnn-label"
                checked={selected === opt.value}
                onChange={() => setSelected(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
        <textarea
          className="min-h-[72px] w-full rounded-md border bg-white px-3 py-2 text-sm"
          placeholder="Optional notes for ML / inspection"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        {mutation.isError ? (
          <p className="text-sm text-red-600">{(mutation.error as Error).message}</p>
        ) : null}
        <Button
          className="w-full"
          disabled={mutation.isPending}
          onClick={() => mutation.mutate()}
        >
          {mutation.isPending ? "Saving…" : "Submit corrected label"}
        </Button>
      </CardContent>
    </Card>
  );
}
