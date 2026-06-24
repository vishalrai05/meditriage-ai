"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Activity, Bell, ChevronDown, Loader2, LogOut, Search } from "lucide-react";
import { useEffect } from "react";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/components/toast";
import { motion } from "@/components/motion";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden min-h-screen w-72 border-r bg-card/80 p-5 backdrop-blur-xl lg:block"
    >
      <Link href="/" className="mb-8 flex items-center gap-3 px-2 text-lg font-bold">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
          <Activity className="h-5 w-5" />
        </span>
        HealthTriage AI
      </Link>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active ? "bg-primary text-white shadow-glow" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
}

export function Topbar({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const initials = user?.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "AI";

  async function handleLogout() {
    try {
      await logout();
      toast({ title: "Logged out", description: "Your session has ended.", variant: "success" });
    } catch {
      toast({ title: "Logout failed", description: "Please try again.", variant: "error" });
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-background/82 backdrop-blur-xl">
      <div className="flex min-h-20 flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back, {user?.name || "there"}</p>
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        <div className="flex flex-1 items-center gap-3 lg:max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-11" placeholder="Search reports, symptoms, actions" />
          </div>
          <Button variant="outline" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <Button variant="outline" className="hidden sm:flex">
            {initials} <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleLogout} aria-label="Logout">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

export function AppShell({ title, children }: { title: string; children: React.ReactNode }) {
  const { isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, router, user]);

  if (isLoading || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 shadow-soft">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span className="text-sm font-medium">Checking your secure session</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <Topbar title={title} />
          <div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
