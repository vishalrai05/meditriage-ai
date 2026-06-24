import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="mb-3 flex items-center gap-2 font-semibold text-foreground">
            <Activity className="h-5 w-5 text-primary" />
            HealthTriage AI
          </div>
          <p className="max-w-md">AI-assisted symptom triage UI for faster, calmer, more informed care decisions.</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-foreground">Product</p>
          <p>Assessment</p>
          <p>Reports</p>
          <p>Assistant</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-foreground">Legal</p>
          <p>Privacy</p>
          <p>Security</p>
          <p>Disclaimer</p>
        </div>
      </div>
    </footer>
  );
}
