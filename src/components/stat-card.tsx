"use client";

import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "@/components/motion";

const toneMap: Record<string, string> = {
  blue: "bg-blue-50 text-primary dark:bg-blue-950",
  teal: "bg-teal-50 text-secondary dark:bg-teal-950",
  green: "bg-green-50 text-success dark:bg-green-950",
  amber: "bg-amber-50 text-warning dark:bg-amber-950"
};

export function StatCard({
  label,
  value,
  suffix,
  trend,
  icon: Icon,
  tone
}: {
  label: string;
  value: string;
  suffix: string;
  trend: string;
  icon: LucideIcon;
  tone: string;
}) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 text-3xl font-bold">
              {value}
              <span className="text-lg text-muted-foreground">{suffix}</span>
            </p>
          </div>
          <span className={`rounded-2xl p-3 ${toneMap[tone]}`}>
            <Icon className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-4 text-sm font-medium text-secondary">{trend}</p>
      </Card>
    </motion.div>
  );
}
