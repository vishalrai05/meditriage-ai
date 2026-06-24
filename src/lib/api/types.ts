export type User = {
  id: string;
  name: string;
  email: string;
};

export type PatientInfo = {
  age?: number;
  gender?: string;
  weight?: number;
  height?: number;
  bloodGroup?: string;
};

export type MedicalHistory = {
  diabetes?: boolean;
  hypertension?: boolean;
  heartDisease?: boolean;
  pregnancy?: boolean;
  smoking?: boolean;
  alcohol?: boolean;
  currentMedications?: string;
  allergies?: string;
};

export type TriageResult = {
  riskLevel?: "Low" | "Moderate" | "High" | "Emergency";
  urgencyLevel: "Low" | "Moderate" | "High" | "Emergency";
  possibleCauses?: string[];
  recommendation?: string;
  recommendedAction: string;
  emergencySigns?: string[];
  explanation?: string;
  safetyNotes: string[];
  disclaimer: string;
  aiSource?: "ai" | "fallback";
};

export type SymptomReport = {
  _id: string;
  user: string;
  patientInfo: PatientInfo;
  symptoms: string[];
  durationDays: number;
  severity: number;
  temperatureF?: number;
  medicalHistory: MedicalHistory;
  result: TriageResult;
  createdAt: string;
  updatedAt: string;
};

export type AnalyzeSymptomsPayload = {
  patientInfo: PatientInfo;
  symptoms: string[];
  durationDays: number;
  severity: number;
  temperatureF?: number;
  medicalHistory: MedicalHistory;
};
