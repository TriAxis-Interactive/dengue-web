"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  BedDouble,
  Bug,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Droplets,
  ExternalLink,
  HeartPulse,
  Hospital,
  Info,
  Languages,
  Pill,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Thermometer,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GUIDE_CONTENT, type GuideLocale } from "@/lib/guide-content";
import { cn } from "@/lib/utils";

const FACT_ICONS = [Clock, Bug, Activity] as const;

export default function DengueGuidePage() {
  const [locale, setLocale] = React.useState<GuideLocale>("en");
  const [activeTab, setActiveTab] = React.useState("about");
  const [checkedIds, setCheckedIds] = React.useState<string[]>([]);

  const content = GUIDE_CONTENT[locale];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const progressPct = Math.round((checkedIds.length / content.prevention.checklist.length) * 100);

  return (
    <div className="space-y-6">
      {/* Sleek Compact Hero Header with Language Switcher */}
      <section className="overflow-hidden rounded-xl bg-gradient-to-r from-[#0F3D5E] via-[#115075] to-[#0E7490] text-white shadow-sm">
        <div className="flex flex-col gap-5 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <Badge className="border-white/25 bg-white/15 text-white hover:bg-white/20">
              {content.badge}
            </Badge>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{content.title}</h1>
            <p className="text-xs leading-relaxed text-sky-100 sm:text-sm">{content.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Bilingual Switcher */}
            <div
              className="inline-flex items-center rounded-lg border border-white/25 bg-slate-950/25 p-1 backdrop-blur-xs"
              role="group"
              aria-label="Language selector"
            >
              <Languages className="ml-2 mr-1.5 h-3.5 w-3.5 text-sky-200" />
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                  locale === "en" ? "bg-white text-slate-900 shadow-xs" : "text-sky-100 hover:bg-white/10"
                )}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLocale("si")}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                  locale === "si" ? "bg-white text-slate-900 shadow-xs" : "text-sky-100 hover:bg-white/10"
                )}
              >
                සිංහල
              </button>
            </div>

            <Button asChild size="sm" variant="secondary" className="bg-white text-slate-900 hover:bg-sky-50">
              <a
                href="https://www.dengue.health.gov.lk/publications/"
                target="_blank"
                rel="noreferrer"
              >
                {content.publicationsLabel} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 4 Separate Inner Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 rounded-xl border bg-white p-1.5 shadow-xs sm:grid-cols-4">
          <TabsTrigger
            value="about"
            className="gap-2 rounded-lg py-2.5 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Info className="h-4 w-4 shrink-0" />
            <span>{content.tabs.about}</span>
          </TabsTrigger>
          <TabsTrigger
            value="prevention"
            className="gap-2 rounded-lg py-2.5 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{content.tabs.prevention}</span>
          </TabsTrigger>
          <TabsTrigger
            value="warnings"
            className="gap-2 rounded-lg py-2.5 text-xs font-semibold data-[state=active]:bg-red-700 data-[state=active]:text-white"
          >
            <AlertOctagon className="h-4 w-4 shrink-0" />
            <span>{content.tabs.warnings}</span>
          </TabsTrigger>
          <TabsTrigger
            value="recovery"
            className="gap-2 rounded-lg py-2.5 text-xs font-semibold data-[state=active]:bg-emerald-700 data-[state=active]:text-white"
          >
            <HeartPulse className="h-4 w-4 shrink-0" />
            <span>{content.tabs.recovery}</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: About Dengue */}
        <TabsContent value="about" className="space-y-5 mt-0">
          <div className="grid gap-4 md:grid-cols-3">
            {content.about.facts.map((fact, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <Card key={fact.badge} className="border-t-2 border-t-primary">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 text-[11px]">
                        {fact.badge}
                      </Badge>
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">{fact.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{fact.detail}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Thermometer className="h-4 w-4 text-orange-600" />
                {content.about.symptomsTitle}
              </CardTitle>
              <CardDescription>{content.about.symptomsSubtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {content.about.symptoms.map((symptom) => (
                  <div
                    key={symptom}
                    className="flex items-center gap-2.5 rounded-lg border bg-slate-50/70 px-3 py-2.5 text-xs font-medium text-slate-800"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                    <span>{symptom}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div>
              <h2 className="text-base font-bold text-foreground">{content.about.phasesTitle}</h2>
              <p className="text-xs text-muted-foreground">{content.about.phasesSubtitle}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {content.about.phases.map((p) => {
                const borderClass =
                  p.tone === "red"
                    ? "border-t-4 border-t-red-600"
                    : p.tone === "emerald"
                      ? "border-t-4 border-t-emerald-600"
                      : "border-t-4 border-t-amber-500";
                const badgeClass =
                  p.tone === "red"
                    ? "border-red-200 bg-red-50 text-red-800"
                    : p.tone === "emerald"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-amber-200 bg-amber-50 text-amber-800";

                return (
                  <Card key={p.phase} className={cn("flex flex-col", borderClass)}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          {p.phase}
                        </span>
                        <Badge className={badgeClass}>{p.window}</Badge>
                      </div>
                      <CardTitle className="text-base">{p.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col justify-between gap-3 text-xs">
                      <p className="text-slate-700 leading-relaxed">{p.summary}</p>
                      <ul className="space-y-1.5 border-t pt-2.5 text-slate-700">
                        {p.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Prevention */}
        <TabsContent value="prevention" className="mt-0">
          <div className="grid gap-5 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <CalendarCheck2 className="h-4 w-4 text-primary" />
                      {content.prevention.checklistTitle}
                    </CardTitle>
                    <CardDescription>{content.prevention.checklistSubtitle}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="tabular-nums font-semibold">
                      {checkedIds.length} / {content.prevention.checklist.length}{" "}
                      {content.prevention.checkedSuffix}
                    </Badge>
                    {checkedIds.length > 0 ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setCheckedIds([])}
                        className="h-7 px-2 text-xs"
                      >
                        {content.prevention.resetLabel}
                      </Button>
                    ) : null}
                  </div>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {content.prevention.checklist.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCheck(item.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors",
                        checked
                          ? "border-emerald-200 bg-emerald-50/70"
                          : "bg-white hover:bg-slate-50"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                          checked
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-300 bg-white"
                        )}
                      >
                        {checked ? <CheckCircle2 className="h-3 w-3" /> : null}
                      </div>
                      <div className="space-y-0.5">
                        <p
                          className={cn(
                            "text-xs font-semibold",
                            checked ? "text-emerald-950 line-through" : "text-slate-800"
                          )}
                        >
                          {item.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <div className="lg:col-span-5 space-y-3">
              {content.prevention.protectionCards.map((card) => {
                const Icon =
                  card.tone === "blue" ? Shield : card.tone === "teal" ? BedDouble : Bug;
                const iconTone =
                  card.tone === "blue"
                    ? "bg-sky-100 text-sky-700"
                    : card.tone === "teal"
                      ? "bg-teal-100 text-teal-800"
                      : "bg-amber-100 text-amber-700";

                return (
                  <Card key={card.title}>
                    <CardContent className="flex items-start gap-3 p-4">
                      <div className={cn("rounded-lg p-2.5 shrink-0", iconTone)}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-foreground">{card.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{card.detail}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              <Card className="border-primary/25 bg-primary/5">
                <CardContent className="space-y-3 p-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{content.prevention.actionsTitle}</p>
                    <p className="text-xs text-muted-foreground">{content.prevention.actionsSubtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm">
                      <Link href="/maps/breeding">
                        {content.prevention.breedingMapLabel} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href="/reports">{content.prevention.reportsLabel}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Warning Signs */}
        <TabsContent value="warnings" className="space-y-5 mt-0">
          <Card className="border-l-4 border-l-red-600 bg-red-50/35">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-red-900">
                <AlertOctagon className="h-5 w-5 text-red-600" />
                {content.warnings.alertTitle}
              </CardTitle>
              <CardDescription className="text-red-800/80">{content.warnings.alertSubtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {content.warnings.signs.map((sign) => (
                  <div
                    key={sign.title}
                    className="rounded-lg border border-red-200 bg-white/95 p-3.5 space-y-1"
                  >
                    <p className="flex items-center gap-1.5 text-xs font-bold text-red-900">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-red-600" />
                      {sign.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{sign.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Pill className="h-4 w-4 text-primary" /> {content.warnings.medsTitle}
              </CardTitle>
              <CardDescription>{content.warnings.medsSubtitle}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" /> {content.warnings.safeLabel}
                </p>
                <p className="text-sm font-bold text-emerald-950">{content.warnings.safeTitle}</p>
                <p className="text-xs text-emerald-900/90 leading-relaxed">{content.warnings.safeDetail}</p>
              </div>

              <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-1.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-800">
                  <XCircle className="h-4 w-4" /> {content.warnings.avoidLabel}
                </p>
                <p className="text-sm font-bold text-red-950">{content.warnings.avoidTitle}</p>
                <p className="text-xs text-red-900/90 leading-relaxed">{content.warnings.avoidDetail}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 4: After Dengue (Post-Recovery Care) */}
        <TabsContent value="recovery" className="space-y-4 mt-0">
          <div>
            <h2 className="text-base font-bold text-foreground">{content.recovery.sectionTitle}</h2>
            <p className="text-xs text-muted-foreground">{content.recovery.sectionSubtitle}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {content.recovery.cards.map((card) => {
              const Icon =
                card.id === "hydration"
                  ? Droplets
                  : card.id === "fatigue"
                    ? BedDouble
                    : card.id === "rash"
                      ? Sparkles
                      : Hospital;
              const iconTone =
                card.id === "hydration"
                  ? "bg-sky-100 text-sky-700"
                  : card.id === "fatigue"
                    ? "bg-indigo-100 text-indigo-700"
                    : card.id === "rash"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700";

              return (
                <Card key={card.id}>
                  <CardHeader className="pb-2.5">
                    <div className="flex items-center gap-3">
                      <div className={cn("rounded-lg p-2.5", iconTone)}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-base">{card.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Minimal Reference Footer */}
      <Card className="bg-slate-50/80">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-slate-800">{content.footer.title}</p>
            <p className="text-xs text-muted-foreground">{content.footer.disclaimer}</p>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0 bg-white">
            <a href="https://www.dengue.health.gov.lk/publications/" target="_blank" rel="noreferrer">
              {content.footer.linkLabel} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
