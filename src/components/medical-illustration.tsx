import { Activity, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function MedicalIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square w-full max-w-lg", className)} aria-hidden="true">
      <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-blue-100 via-white to-teal-100 shadow-soft dark:from-blue-950 dark:via-slate-900 dark:to-teal-950" />
      <div className="absolute left-1/2 top-10 h-64 w-44 -translate-x-1/2 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="absolute left-1/2 top-24 h-24 w-24 -translate-x-1/2 rounded-full bg-blue-50 dark:bg-slate-700" />
      <div className="absolute left-1/2 top-52 h-36 w-56 -translate-x-1/2 rounded-[2.5rem] bg-primary/90 shadow-glow" />
      <div className="absolute left-[23%] top-[48%] h-24 w-10 rounded-full bg-primary/80" />
      <div className="absolute right-[23%] top-[48%] h-24 w-10 rounded-full bg-secondary/80" />
      <div className="absolute left-12 top-20 rounded-2xl border bg-card p-4 shadow-soft">
        <HeartPulse className="h-7 w-7 text-danger" />
        <p className="mt-2 text-xs font-semibold">Pulse 72</p>
      </div>
      <div className="absolute bottom-14 left-10 rounded-2xl border bg-card p-4 shadow-soft">
        <Activity className="h-7 w-7 text-primary" />
        <p className="mt-2 text-xs font-semibold">Score 86</p>
      </div>
      <div className="absolute right-8 top-24 rounded-2xl border bg-card p-4 shadow-soft">
        <ShieldCheck className="h-7 w-7 text-success" />
        <p className="mt-2 text-xs font-semibold">Low risk</p>
      </div>
      <div className="absolute bottom-24 right-12 rounded-full bg-secondary p-4 text-white shadow-soft">
        <Sparkles className="h-7 w-7" />
      </div>
    </div>
  );
}
