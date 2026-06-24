import { Activity, HeartPulse } from "lucide-react";

export function BodyIllustration() {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-xs rounded-[2rem] border bg-gradient-to-b from-blue-50 to-teal-50 p-6 shadow-inner dark:from-blue-950 dark:to-teal-950" aria-hidden="true">
      <div className="mx-auto h-16 w-16 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="mx-auto mt-4 h-44 w-28 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="absolute left-12 top-32 h-32 w-8 rotate-12 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="absolute right-12 top-32 h-32 w-8 -rotate-12 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="absolute bottom-10 left-24 h-36 w-9 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <div className="absolute bottom-10 right-24 h-36 w-9 rounded-full bg-white shadow-soft dark:bg-slate-800" />
      <span className="absolute left-1/2 top-40 -translate-x-1/2 rounded-full bg-danger p-3 text-white shadow-soft">
        <HeartPulse className="h-5 w-5" />
      </span>
      <span className="absolute right-12 top-56 rounded-full bg-primary p-3 text-white shadow-soft">
        <Activity className="h-5 w-5" />
      </span>
    </div>
  );
}
