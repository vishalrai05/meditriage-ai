"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, FileText } from "lucide-react";
import { ActivityChart } from "@/components/activity-chart";
import { AppShell } from "@/components/app-shell";
import { RiskBadge } from "@/components/risk-badge";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { quickActions, reports, stats } from "@/lib/data";

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        <Card className="overflow-hidden bg-gradient-to-br from-primary to-secondary text-white">
          <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-medium text-white/80">Today&apos;s overview</p>
              <h2 className="mt-2 text-3xl font-bold">Your health signals look steady.</h2>
              <p className="mt-3 max-w-2xl text-white/80">Complete a symptom check or review recent reports to keep your triage history up to date.</p>
            </div>
            <Button asChild variant="outline" className="bg-white text-primary hover:bg-white/90">
              <Link href="/symptom-checker">Start Assessment <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity Chart</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityChart />
            </CardContent>
          </Card>
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Recent Reports</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reports.slice(0, 3).map((report) => (
                  <div key={report.id} className="flex items-center justify-between rounded-2xl border p-3">
                    <div>
                      <p className="font-medium">{report.symptoms}</p>
                      <p className="text-xs text-muted-foreground">{report.date}</p>
                    </div>
                    <RiskBadge level={report.risk} />
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <span className="rounded-2xl bg-amber-50 p-4 text-warning dark:bg-amber-950"><CalendarClock className="h-6 w-6" /></span>
                <div>
                  <p className="font-semibold">Upcoming Reminder</p>
                  <p className="text-sm text-muted-foreground">Follow-up symptom check tomorrow at 9:00 AM.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Symptom Checks</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="py-3">Report</th>
                  <th>Symptoms</th>
                  <th>Risk</th>
                  <th>Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-t">
                    <td className="py-4 font-medium">{report.id}</td>
                    <td>{report.symptoms}</td>
                    <td><RiskBadge level={report.risk} /></td>
                    <td>{report.score}/100</td>
                    <td>{report.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href} className="rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <action.icon className="h-6 w-6 text-primary" />
              <p className="mt-4 font-semibold">{action.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
