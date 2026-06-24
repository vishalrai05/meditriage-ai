"use client";

import { Search, X } from "lucide-react";
import { symptomOptions } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function SymptomsSelector({
  selected,
  onChange
}: {
  selected: string[];
  onChange: (symptoms: string[]) => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => symptomOptions.filter((symptom) => symptom.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  function toggle(symptom: string) {
    onChange(selected.includes(symptom) ? selected.filter((item) => item !== symptom) : [...selected, symptom]);
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search symptoms" className="pl-11" />
      </div>
      <div className="flex flex-wrap gap-2">
        {selected.map((symptom) => (
          <Badge key={symptom} className="border-blue-200 bg-blue-50 text-primary dark:border-blue-900 dark:bg-blue-950">
            {symptom}
            <button className="ml-2" onClick={() => toggle(symptom)} aria-label={`Remove ${symptom}`} type="button">
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map((symptom) => (
          <button
            type="button"
            key={symptom}
            onClick={() => toggle(symptom)}
            className={cn(
              "rounded-2xl border px-4 py-3 text-left text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-soft",
              selected.includes(symptom) ? "border-primary bg-blue-50 text-primary dark:bg-blue-950" : "bg-card"
            )}
          >
            {symptom}
          </button>
        ))}
      </div>
    </div>
  );
}
