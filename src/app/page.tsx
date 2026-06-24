"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, type LucideIcon, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { Footer } from "@/components/footer";
import { MedicalIllustration } from "@/components/medical-illustration";
import { MotionSection, motion } from "@/components/motion";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features: Array<{ title: string; description: string; icon: LucideIcon }> = [
  { title: "Guided symptom intake", description: "Elegant multi-step forms help people describe what they feel without friction.", icon: Stethoscope },
  { title: "AI-ready triage summaries", description: "Structured cards prepare assessment data for future model integration.", icon: Sparkles },
  { title: "Risk-first reporting", description: "Clear risk badges and action panels prioritize what matters most.", icon: ShieldCheck }
];

const faqs = [
  ["Is this medical advice?", "No. This UI is designed for triage assistance and always recommends professional care for urgent symptoms."],
  ["Does it store real patient data?", "Not yet. This frontend prototype uses dummy data only."],
  ["Can it support dark mode?", "Yes. The interface includes a dark mode toggle and theme-aware cards."]
];

export default function LandingPage() {
  return (
    <div className="health-gradient min-h-screen">
      <Navbar />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:pb-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center rounded-full border bg-card/70 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
              <Sparkles className="mr-2 h-4 w-4 text-secondary" />
              AI-assisted healthcare workflow
            </div>
            <h1 className="max-w-4xl text-5xl font-bold tracking-normal text-foreground sm:text-6xl lg:text-7xl">
              AI Health Symptom Triage
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              A premium healthcare dashboard experience for guided symptom checks, risk-aware results, and calm next-step recommendations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/symptom-checker">
                  Start Assessment <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#features">Learn More</a>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <MedicalIllustration />
          </motion.div>
        </section>

        <MotionSection className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" id="features">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">Features</p>
              <h2 className="mt-2 text-3xl font-bold">Designed for clinical clarity</h2>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <Card key={title} className="transition hover:-translate-y-1 hover:shadow-glow">
                <CardHeader>
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary dark:bg-blue-950">
                    <Icon className="h-6 w-6" />
                  </span>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-muted-foreground">{description}</CardContent>
              </Card>
            ))}
          </div>
        </MotionSection>

        <MotionSection className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" id="how">
          <div className="grid gap-5 md:grid-cols-4">
            {["Profile", "Symptoms", "History", "AI Result"].map((step, index) => (
              <div key={step} className="rounded-2xl border bg-card p-6 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
                <h3 className="mt-5 font-semibold">{step}</h3>
                <p className="mt-2 text-sm text-muted-foreground">A focused step in the triage journey with accessible controls.</p>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {["The interface feels calm and premium.", "Risk badges make action obvious.", "The flow is fast enough for repeated use."].map((quote) => (
              <Card key={quote} className="p-6">
                <CheckCircle2 className="h-6 w-6 text-success" />
                <p className="mt-4 text-lg font-semibold">{quote}</p>
                <p className="mt-3 text-sm text-muted-foreground">Healthcare product design review</p>
              </Card>
            ))}
          </div>
        </MotionSection>

        <MotionSection className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8" id="faq">
          <h2 className="mb-6 text-3xl font-bold">FAQ</h2>
          <div className="space-y-4">
            {faqs.map(([question, answer]) => (
              <Card key={question} className="p-6">
                <p className="font-semibold">{question}</p>
                <p className="mt-2 text-sm text-muted-foreground">{answer}</p>
              </Card>
            ))}
          </div>
        </MotionSection>
      </main>
      <Footer />
    </div>
  );
}
