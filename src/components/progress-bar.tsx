export function ProgressBar({ step, total = 4 }: { step: number; total?: number }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium">Step {step} of {total}</span>
        <span className="text-muted-foreground">{Math.round((step / total) * 100)}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </div>
  );
}
