"use client";

import Link from "next/link";
import { Chrome, Loader2, Lock, Mail } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MedicalIllustration } from "@/components/medical-illustration";
import { useAuth } from "@/components/auth-provider";
import { useToast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api/axios";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, isLoading } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/dashboard");
    }
  }, [isLoading, router, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      toast({ title: "Welcome back", description: "You are now logged in.", variant: "success" });
      router.push("/dashboard");
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      toast({ title: "Login failed", description: message, variant: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="hidden place-items-center health-gradient p-10 lg:grid">
        <MedicalIllustration />
      </section>
      <section className="flex items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-3xl">Welcome back</CardTitle>
            <p className="text-sm text-muted-foreground">Sign in to continue your health assessment journey.</p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block text-sm font-medium">
                Email
                <span className="relative mt-2 block">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="pl-11"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </span>
              </label>
              <label className="block text-sm font-medium">
                Password
                <span className="relative mt-2 block">
                  <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Enter your password"
                    className="pl-11"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </span>
              </label>
              {error && (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                  {error}
                </p>
              )}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" className="h-4 w-4 rounded border-border" />
                  Remember me
                </label>
                <Link href="/login" className="font-medium text-primary">Forgot password?</Link>
              </div>
              <Button className="w-full" type="submit" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Login
              </Button>
              <Button variant="outline" className="w-full" type="button">
                <Chrome className="h-4 w-4" />
                Continue with Google
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                New here? <Link href="/register" className="font-semibold text-primary">Create account</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
