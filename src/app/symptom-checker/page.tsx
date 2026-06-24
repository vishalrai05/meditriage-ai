"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Pill, Thermometer } from "lucide-react";
import { FormEvent, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { BodyIllustration } from "@/components/body-illustration";
import { ProgressBar } from "@/components/progress-bar";
import { SymptomsSelector } from "@/components/symptoms-selector";
import { useToast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { motion } from "@/components/motion";
import { getApiErrorMessage } from "@/lib/api/axios";
import { analyzeSymptoms } from "@/lib/api/symptoms";
import type { MedicalHistory, PatientInfo } from "@/lib/api/types";

export default function SymptomCheckerPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    age: 32,
    gender: "Male",
    weight: 72,
    height: 178,
    bloodGroup: "O+"
  });
  const [symptoms, setSymptoms] = useState<string[]>(["Fever", "Fatigue"]);
  const [durationDays, setDurationDays] = useState(3);
  const [severity, setSeverity] = useState(4);
  const [temperatureF, setTemperatureF] = useState(100);
  const [medicalHistory, setMedicalHistory] = useState<MedicalHistory>({
    diabetes: false,
    hypertension: false,
    heartDisease: false,
    pregnancy: false,
    smoking: false,
    alcohol: false,
    currentMedications: "",
    allergies: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updatePatientInfo(key: keyof PatientInfo, value: string) {
    setPatientInfo((current) => ({
      ...current,
      [key]: ["age", "weight", "height"].includes(key) ? Number(value) || undefined : value
    }));
  }

  function updateMedicalHistory(key: keyof MedicalHistory, value: string | boolean) {
    setMedicalHistory((current) => ({ ...current, [key]: value }));
  }

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (symptoms.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }

    setSubmitting(true);
    try {
      const { report } = await analyzeSymptoms({
        patientInfo,
        symptoms,
        durationDays,
        severity,
        temperatureF,
        medicalHistory
      });
      toast({ title: "Analysis complete", description: "Your triage result is ready.", variant: "success" });
      router.push(`/result?id=${report._id}`);
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      toast({ title: "Analysis failed", description: message, variant: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell title="Symptom Checker">
      <form className="mx-auto max-w-6xl space-y-6" onSubmit={handleAnalyze}>
        <Card>
          <CardHeader>
            <CardTitle>Guided AI Assessment</CardTitle>
            <ProgressBar step={step} />
          </CardHeader>
          <CardContent>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="min-h-[520px]"
            >
              {step === 1 && (
                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    ["Age", "age", "number"],
                    ["Gender", "gender", "text"],
                    ["Weight", "weight", "number"],
                    ["Height", "height", "number"],
                    ["Blood Group", "bloodGroup", "text"]
                  ].map(([label, key, type]) => (
                    <label key={key} className="block text-sm font-medium">
                      {label}
                      <Input
                        className="mt-2"
                        type={type}
                        placeholder={label === "Gender" ? "Select gender" : `Enter ${label.toLowerCase()}`}
                        value={patientInfo[key as keyof PatientInfo] ?? ""}
                        onChange={(event) => updatePatientInfo(key as keyof PatientInfo, event.target.value)}
                      />
                    </label>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
                  <div className="space-y-6">
                    <SymptomsSelector selected={symptoms} onChange={setSymptoms} />
                    <div className="grid gap-5 md:grid-cols-3">
                      <div className="rounded-2xl border p-4">
                        <p className="font-medium">Duration</p>
                        <input type="range" min="1" max="14" value={durationDays} onChange={(event) => setDurationDays(Number(event.target.value))} className="mt-5 w-full accent-primary" aria-label="Duration" />
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>1 day</span><span>{durationDays} days</span></div>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <p className="font-medium">Severity</p>
                        <input type="range" min="1" max="10" value={severity} onChange={(event) => setSeverity(Number(event.target.value))} className="mt-5 w-full accent-primary" aria-label="Severity" />
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>Mild</span><span>{severity}/10</span></div>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <p className="font-medium">Temperature</p>
                        <input type="range" min="96" max="104" value={temperatureF} onChange={(event) => setTemperatureF(Number(event.target.value))} className="mt-5 w-full accent-primary" aria-label="Temperature" />
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>96F</span><span>{temperatureF}F</span></div>
                      </div>
                    </div>
                  </div>
                  <BodyIllustration />
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    ["Diabetes", "diabetes"],
                    ["Hypertension", "hypertension"],
                    ["Heart disease", "heartDisease"],
                    ["Pregnancy", "pregnancy"],
                    ["Smoking", "smoking"],
                    ["Alcohol", "alcohol"]
                  ].map(([label, key]) => (
                    <label key={key} className="flex items-center justify-between rounded-2xl border p-4">
                      <span className="font-medium">{label}</span>
                      <input
                        type="checkbox"
                        className="h-5 w-5 rounded border-border accent-primary"
                        checked={Boolean(medicalHistory[key as keyof MedicalHistory])}
                        onChange={(event) => updateMedicalHistory(key as keyof MedicalHistory, event.target.checked)}
                      />
                    </label>
                  ))}
                  <label className="block text-sm font-medium md:col-span-2">
                    Current medications
                    <Input className="mt-2" placeholder="List current medications" value={medicalHistory.currentMedications || ""} onChange={(event) => updateMedicalHistory("currentMedications", event.target.value)} />
                  </label>
                  <label className="block text-sm font-medium md:col-span-2">
                    Allergies
                    <Input className="mt-2" placeholder="List allergies" value={medicalHistory.allergies || ""} onChange={(event) => updateMedicalHistory("allergies", event.target.value)} />
                  </label>
                </div>
              )}

              {step === 4 && (
                <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
                  <div className="space-y-4">
                    {[
                      ["Patient profile", `${patientInfo.age || "Unknown"} years, ${patientInfo.gender || "Not specified"}, ${patientInfo.weight || "-"} kg, ${patientInfo.bloodGroup || "-"}`],
                      ["Symptoms", `${symptoms.join(", ") || "None selected"} · ${durationDays} days · severity ${severity}/10`],
                      ["Medical history", Object.entries(medicalHistory).filter(([, value]) => value === true).map(([key]) => key).join(", ") || "No chronic diseases selected"],
                      ["Medication and allergies", `${medicalHistory.currentMedications || "No medications listed"} · ${medicalHistory.allergies || "No allergies listed"}`]
                    ].map(([title, value]) => (
                      <div key={title} className="rounded-2xl border p-5">
                        <p className="font-semibold">{title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{value}</p>
                      </div>
                    ))}
                  </div>
                  <Card className="border-primary/30 bg-blue-50/70 dark:bg-blue-950/40">
                    <CardContent className="p-6">
                      <CheckCircle2 className="h-10 w-10 text-success" />
                      <h3 className="mt-5 text-2xl font-bold">Ready for AI analysis</h3>
                      <p className="mt-3 text-sm text-muted-foreground">Your information will be sent securely to the triage API for urgency guidance.</p>
                      {error && <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">{error}</p>}
                      <Button size="lg" className="mt-6 w-full" type="submit" disabled={submitting}>
                        {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
                        Analyze with AI <ArrowRight className="h-5 w-5" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </motion.div>

            <div className="mt-6 flex justify-between border-t pt-6">
              <Button type="button" variant="outline" onClick={() => setStep((current) => Math.max(1, current - 1))} disabled={step === 1 || submitting}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              {step < 4 && (
                <Button type="button" onClick={() => setStep((current) => Math.min(4, current + 1))}>
                  Next <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardContent className="flex gap-4 p-5">
              <Thermometer className="h-6 w-6 text-danger" />
              <div>
                <p className="font-semibold">Emergency-first triage</p>
                <p className="text-sm text-muted-foreground">High-risk symptoms are visually prioritized in result cards.</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex gap-4 p-5">
              <Pill className="h-6 w-6 text-secondary" />
              <div>
                <p className="font-semibold">Medication-aware UI</p>
                <p className="text-sm text-muted-foreground">History inputs prepare the product for safer future AI context.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </AppShell>
  );
}
