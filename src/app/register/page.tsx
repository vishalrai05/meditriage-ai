"use client";

import Link from "next/link";
import { Loader2, Lock, Mail, type LucideIcon, UserRound } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MedicalIllustration } from "@/components/medical-illustration";
import { useAuth } from "@/components/auth-provider";
import { useToast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api/axios";

type RegisterField = {
  label: string;
  name: "name" | "email" | "password" | "confirmPassword";
  type: string;
  placeholder: string;
  icon: LucideIcon;
};

export default function RegisterPage() {
  const router = useRouter();
  const { register, user, isLoading } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fields: RegisterField[] = [
    { label: "Name", name: "name", type: "text", placeholder: "Vishal Rai", icon: UserRound },
    { label: "Email", name: "email", type: "email", placeholder: "you@example.com", icon: Mail },
    { label: "Password", name: "password", type: "password", placeholder: "Enter a password", icon: Lock },
    { label: "Confirm Password", name: "confirmPassword", type: "password", placeholder: "Confirm your password", icon: Lock }
  ];

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/dashboard");
    }
  }, [isLoading, router, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      toast({ title: "Account created", description: "Your secure session is ready.", variant: "success" });
      router.push("/dashboard");
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      toast({ title: "Registration failed", description: message, variant: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="flex items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-3xl">Create account</CardTitle>
            <p className="text-sm text-muted-foreground">Build a personal health profile for faster assessments.</p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {fields.map(({ label, name, type, placeholder, icon: Icon }) => (
                <label key={name} className="block text-sm font-medium">
                  {label}
                  <span className="relative mt-2 block">
                    <Icon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type={type}
                      placeholder={placeholder}
                      className="pl-11"
                      value={form[name]}
                      onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
                      required
                      minLength={name.includes("password") ? 8 : undefined}
                    />
                  </span>
                </label>
              ))}
              {error && (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                  {error}
                </p>
              )}
              <Button className="w-full" type="submit" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Account
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="font-semibold text-primary">Login</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
      <section className="hidden place-items-center health-gradient p-10 lg:grid">
        <MedicalIllustration />
      </section>
    </main>
  );
}
