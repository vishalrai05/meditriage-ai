import { timeline } from "@/lib/data";

export function Timeline() {
  return (
    <div className="space-y-6">
      {timeline.map((item) => (
        <div key={item.title} className="relative pl-8">
          <span className="absolute left-0 top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-blue-100 dark:ring-blue-950" />
          <div className="absolute bottom-[-1.5rem] left-[5px] top-5 w-px bg-border last:hidden" />
          <p className="font-semibold">{item.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
          <p className="mt-2 text-xs font-medium text-primary">{item.time}</p>
        </div>
      ))}
    </div>
  );
}
