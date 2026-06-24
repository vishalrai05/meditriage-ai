import { Activity, Bot, CalendarClock, FileText, HeartPulse, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";

export const stats = [
  { label: "Health Score", value: "86", suffix: "/100", trend: "+8%", icon: HeartPulse, tone: "blue" },
  { label: "Previous Assessments", value: "12", suffix: "", trend: "+3", icon: FileText, tone: "teal" },
  { label: "Risk Level", value: "Low", suffix: "", trend: "Stable", icon: ShieldAlert, tone: "green" },
  { label: "AI Assistant", value: "24/7", suffix: "", trend: "Online", icon: Bot, tone: "amber" }
];

export const activityData = [
  { day: "Mon", checks: 3, score: 76 },
  { day: "Tue", checks: 4, score: 82 },
  { day: "Wed", checks: 2, score: 79 },
  { day: "Thu", checks: 5, score: 88 },
  { day: "Fri", checks: 3, score: 86 },
  { day: "Sat", checks: 6, score: 91 },
  { day: "Sun", checks: 4, score: 89 }
];

export const symptomOptions = [
  "Fever",
  "Cough",
  "Shortness of breath",
  "Headache",
  "Fatigue",
  "Chest discomfort",
  "Sore throat",
  "Nausea",
  "Dizziness",
  "Muscle pain",
  "Runny nose",
  "Abdominal pain"
];

export const reports = [
  { id: "R-2048", date: "Today, 9:40 AM", symptoms: "Fever, fatigue", risk: "Low", score: 86, action: "Hydration and rest" },
  { id: "R-2032", date: "Jun 20, 2026", symptoms: "Cough, sore throat", risk: "Moderate", score: 72, action: "Consult clinician" },
  { id: "R-1984", date: "Jun 14, 2026", symptoms: "Headache, dizziness", risk: "Low", score: 81, action: "Monitor symptoms" },
  { id: "R-1901", date: "May 29, 2026", symptoms: "Chest discomfort", risk: "High", score: 44, action: "Urgent care recommended" }
];

export const timeline = [
  { title: "AI assessment completed", description: "Low respiratory risk with recommended home care.", time: "Today" },
  { title: "Reminder scheduled", description: "Follow-up symptom check tomorrow morning.", time: "Yesterday" },
  { title: "Report shared", description: "Summary exported for primary care appointment.", time: "Jun 20" }
];

export const quickActions = [
  { title: "Start Symptom Check", description: "Begin a guided 4-step assessment.", icon: Stethoscope, href: "/symptom-checker" },
  { title: "View Recent Reports", description: "Open saved AI triage summaries.", icon: FileText, href: "/history" },
  { title: "Ask AI Assistant", description: "Get general care guidance.", icon: Sparkles, href: "/result" },
  { title: "Set Reminder", description: "Schedule follow-up monitoring.", icon: CalendarClock, href: "/profile" }
];

export const conditions = [
  { name: "Seasonal viral infection", confidence: "72%" },
  { name: "Mild dehydration", confidence: "48%" },
  { name: "Allergic irritation", confidence: "34%" }
];

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Activity },
  { href: "/symptom-checker", label: "Symptom Checker", icon: Stethoscope },
  { href: "/result", label: "Results", icon: ShieldAlert },
  { href: "/history", label: "History", icon: FileText },
  { href: "/profile", label: "Profile", icon: HeartPulse }
];
