"use client";

import Link from "next/link";
import { AlertTriangle, Download, FileDown, HeartPulse, Loader2, RotateCcw, Save, ShieldAlert } from "lucide-react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { RiskBadge } from "@/components/risk-badge";
import { useToast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getApiErrorMessage } from "@/lib/api/axios";
import { downloadReportPdf, getHistory, getReportById, saveBlob } from "@/lib/api/symptoms";
import type { SymptomReport } from "@/lib/api/types";

function scoreFromRisk(level?: string) {
  if (level === "Emergency") return 20;
  if (level === "High") return 45;
  if (level === "Moderate") return 70;
  return 88;
}

function ResultContent() {
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");
  const { toast } = useToast();
  const [report, setReport] = useState<SymptomReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadReport() {
      setLoading(true);
      setError("");
      try {
        const data = reportId ? await getReportById(reportId) : await getHistory().then((response) => ({ report: response.reports[0] }));
        if (active) {
          setReport(data.report || null);
        }
      } catch (caughtError) {
        const message = getApiErrorMessage(caughtError);
        if (active) {
          setError(message);
        }
        toast({ title: "Could not load result", description: message, variant: "error" });
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadReport();
    return () => {
      active = false;
    };
  }, [reportId, toast]);

  const score = scoreFromRisk(report?.result.urgencyLevel);
  const summaryItems = useMemo(
    () => [
      ["Symptoms", report?.symptoms.join(", ") || "-"],
      ["Duration", report ? `${report.durationDays} days` : "-"],
      ["Severity", report ? `${report.severity}/10` : "-"]
    ],
    [report]
  );

  async function handleDownloadPdf() {
    if (!report) {
      return;
    }

    setDownloading(true);
    try {
      const response = await downloadReportPdf(report._id);
      saveBlob(response.data, `symptom-report-${report._id}.pdf`);
      toast({ title: "PDF downloaded", description: "Your report has been saved.", variant: "success" });
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      toast({ title: "PDF download failed", description: message, variant: "error" });
    } finally {
      setDownloading(false);
    }
  }

  if (loading) {
    return (
      <AppShell title="Assessment Result">
        <div className="grid min-h-[50vh] place-items-center">
          <div className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 shadow-soft">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-sm font-medium">Loading result</span>
          </div>
        </div>
      </AppShell>
    );
  }

  if (error || !report) {
    return (
      <AppShell title="Assessment Result">
        <Card>
          <CardContent className="p-6">
            <p className="font-semibold">No report found</p>
            <p className="mt-2 text-sm text-muted-foreground">{error || "Start a new assessment to generate a triage result."}</p>
            <Button asChild className="mt-5">
              <Link href="/symptom-checker">Start New Assessment</Link>
            </Button>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell title="Assessment Result">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/40 dark:to-blue-950/40">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <span className="rounded-2xl bg-white p-4 text-success shadow-soft dark:bg-slate-900">
                  <HeartPulse className="h-8 w-8" />
                </span>
                <RiskBadge level={report.result.urgencyLevel} />
              </div>
              <p className="mt-8 text-sm text-muted-foreground">Health Score</p>
              <p className="text-6xl font-bold">{score}<span className="text-2xl text-muted-foreground">/100</span></p>
              <p className="mt-4 text-sm text-muted-foreground">
                Urgency level: {report.result.riskLevel || report.result.urgencyLevel}. Review the recommended action and safety notes below.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Button type="button" onClick={handleDownloadPdf} disabled={downloading}>
                {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                Download PDF
              </Button>
              <Button type="button" variant="secondary"><Save className="h-4 w-4" /> Saved Report</Button>
              <Button asChild variant="outline"><Link href="/symptom-checker"><RotateCcw className="h-4 w-4" /> Start New Assessment</Link></Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Possible Causes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(report.result.possibleCauses?.length ? report.result.possibleCauses : summaryItems.map(([label, value]) => `${label}: ${value}`)).map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border p-4">
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-primary" /> Recommended Action</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-muted-foreground">
              {report.result.recommendation || report.result.recommendedAction}
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-300"><AlertTriangle className="h-5 w-5" /> Safety Notes</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm text-amber-800 dark:text-amber-200">
              {(report.result.emergencySigns?.length ? report.result.emergencySigns : report.result.safetyNotes).map((note) => <p key={note}>{note}</p>)}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Explanation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
              {report.result.explanation && <p>{report.result.explanation}</p>}
              <div className="rounded-2xl border bg-muted p-4">
                <FileDown className="mb-2 h-5 w-5 text-primary" />
                {report.result.disclaimer}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultContent />
    </Suspense>
  );
}
