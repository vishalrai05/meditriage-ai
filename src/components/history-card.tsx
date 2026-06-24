import Link from "next/link";
import { Download, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/risk-badge";
import type { SymptomReport } from "@/lib/api/types";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(date));
}

function scoreFromRisk(level: string) {
  if (level === "Emergency") return 20;
  if (level === "High") return 45;
  if (level === "Moderate") return 70;
  return 88;
}

export function HistoryCard({
  report,
  onDelete,
  onDownload,
  deleting
}: {
  report: SymptomReport;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
  deleting?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft md:flex-row md:items-center md:justify-between">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <p className="font-semibold">{report._id.slice(-8).toUpperCase()}</p>
          <RiskBadge level={report.result.urgencyLevel} />
        </div>
        <p className="text-sm text-muted-foreground">{formatDate(report.createdAt)} · {report.symptoms.join(", ")}</p>
        <p className="mt-1 text-sm">{report.result.recommendedAction}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-2xl bg-muted px-4 py-2 text-sm font-semibold">{scoreFromRisk(report.result.urgencyLevel)}/100</span>
        <Button asChild variant="outline" size="icon" aria-label="Open report">
          <Link href={`/result?id=${report._id}`}>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
        <Button variant="outline" size="icon" aria-label="Download PDF" onClick={() => onDownload(report._id)}>
          <Download className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Delete report" onClick={() => onDelete(report._id)} disabled={deleting}>
          {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4 text-danger" />}
        </Button>
      </div>
    </div>
  );
}
