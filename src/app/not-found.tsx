import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import { MedicalIllustration } from "@/components/medical-illustration";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center health-gradient p-6">
      <div className="grid max-w-5xl items-center gap-10 lg:grid-cols-2">
        <MedicalIllustration />
        <div>
          <SearchX className="h-12 w-12 text-primary" />
          <h1 className="mt-6 text-5xl font-bold">Page not found</h1>
          <p className="mt-4 text-muted-foreground">The page you requested is not available in this triage prototype.</p>
          <Button asChild className="mt-8">
            <Link href="/"><Home className="h-4 w-4" /> Return Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
