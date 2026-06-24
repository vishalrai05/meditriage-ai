"use client";

import { Filter, Loader2, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { HistoryCard } from "@/components/history-card";
import { Timeline } from "@/components/timeline";
import { useToast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api/axios";
import { deleteReport, downloadReportPdf, getHistory, saveBlob } from "@/lib/api/symptoms";
import type { SymptomReport } from "@/lib/api/types";

export default function HistoryPage() {
  const { toast } = useToast();
  const [reports, setReports] = useState<SymptomReport[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      setLoading(true);
      setError("");
      try {
        const data = await getHistory();
        if (active) {
          setReports(data.reports);
        }
      } catch (caughtError) {
        const message = getApiErrorMessage(caughtError);
        if (active) {
          setError(message);
        }
        toast({ title: "Could not load history", description: message, variant: "error" });
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadHistory();
    return () => {
      active = false;
    };
  }, [toast]);

  const filteredReports = useMemo(
    () => reports.filter((report) => {
      const text = `${report.symptoms.join(" ")} ${report.result.urgencyLevel} ${report.result.recommendedAction}`.toLowerCase();
      return text.includes(query.toLowerCase());
    }),
    [query, reports]
  );

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await deleteReport(id);
      setReports((current) => current.filter((report) => report._id !== id));
      toast({ title: "Report deleted", description: "The report was removed from history.", variant: "success" });
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      toast({ title: "Delete failed", description: message, variant: "error" });
    } finally {
      setDeletingId("");
    }
  }

  async function handleDownload(id: string) {
    try {
      const response = await downloadReportPdf(id);
      saveBlob(response.data, `symptom-report-${id}.pdf`);
      toast({ title: "PDF downloaded", description: "Your report has been saved.", variant: "success" });
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      toast({ title: "PDF download failed", description: message, variant: "error" });
    }
  }

  return (
    <AppShell title="History">
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <Card>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-11" placeholder="Search previous reports" value={query} onChange={(event) => setQuery(event.target.value)} />
              </div>
              <Button variant="outline"><Filter className="h-4 w-4" /> Filters</Button>
            </CardContent>
          </Card>
          {loading && (
            <Card>
              <CardContent className="flex items-center gap-3 p-6">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                <span className="text-sm font-medium">Loading reports</span>
              </CardContent>
            </Card>
          )}
          {error && !loading && (
            <Card>
              <CardContent className="p-6 text-sm text-danger">{error}</CardContent>
            </Card>
          )}
          {!loading && !error && filteredReports.length === 0 && (
            <Card>
              <CardContent className="p-6">
                <p className="font-semibold">No reports found</p>
                <p className="mt-2 text-sm text-muted-foreground">Completed symptom checks will appear here.</p>
              </CardContent>
            </Card>
          )}
          {filteredReports.map((report) => (
            <HistoryCard key={report._id} report={report} onDelete={handleDelete} onDownload={handleDownload} deleting={deletingId === report._id} />
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
