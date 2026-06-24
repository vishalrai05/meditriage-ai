const MEDICAL_DISCLAIMER =
  "This tool does not provide a medical diagnosis or replace a licensed clinician. It only estimates urgency from the information provided. If symptoms are severe, worsening, or you feel unsafe, seek emergency medical care immediately.";

const emergencyTerms = [
  "chest pain",
  "severe chest pain",
  "difficulty breathing",
  "shortness of breath",
  "blue lips",
  "fainting",
  "unconscious",
  "seizure",
  "stroke",
  "facial droop",
  "severe bleeding",
  "suicidal",
  "anaphylaxis"
];

const highRiskTerms = [
  "chest discomfort",
  "persistent vomiting",
  "confusion",
  "severe abdominal pain",
  "high fever",
  "dehydration",
  "wheezing",
  "rapid heartbeat"
];

function normalizeSymptoms(symptoms = []) {
  return symptoms.map((symptom) => String(symptom).toLowerCase().trim()).filter(Boolean);
}

function hasAnySymptom(symptoms, terms) {
  return symptoms.some((symptom) => terms.some((term) => symptom.includes(term)));
}

function analyzeTriage(input = {}) {
  const symptoms = normalizeSymptoms(input.symptoms);
  const severity = Number(input.severity || 1);
  const durationDays = Number(input.durationDays || 0);
  const temperatureF = Number(input.temperatureF || 0);
  const medicalHistory = input.medicalHistory || {};
  const safetyNotes = [];

  const hasEmergencySignal =
    hasAnySymptom(symptoms, emergencyTerms) ||
    temperatureF >= 104 ||
    severity >= 9 ||
    (symptoms.includes("chest discomfort") && hasAnySymptom(symptoms, ["shortness of breath", "difficulty breathing"]));

  if (hasEmergencySignal) {
    safetyNotes.push("One or more urgent warning signs were reported.");
    return {
      urgencyLevel: "Emergency",
      recommendedAction: "Seek emergency medical care now or call your local emergency number.",
      safetyNotes,
      disclaimer: MEDICAL_DISCLAIMER
    };
  }

  const hasRiskFactor =
    Boolean(medicalHistory.heartDisease) ||
    Boolean(medicalHistory.pregnancy) ||
    Boolean(medicalHistory.diabetes) ||
    Boolean(medicalHistory.hypertension);

  const highRiskSignal = hasAnySymptom(symptoms, highRiskTerms) || severity >= 7 || temperatureF >= 102.5;

  if (highRiskSignal || (hasRiskFactor && severity >= 6)) {
    safetyNotes.push("Symptoms or health history suggest prompt clinical review is appropriate.");
    return {
      urgencyLevel: "High",
      recommendedAction: "Contact a healthcare professional today or visit urgent care, especially if symptoms worsen.",
      safetyNotes,
      disclaimer: MEDICAL_DISCLAIMER
    };
  }

  if (severity >= 4 || durationDays >= 3 || temperatureF >= 100.4) {
    safetyNotes.push("Monitor symptoms closely and reassess if they continue or worsen.");
    return {
      urgencyLevel: "Moderate",
      recommendedAction: "Consider scheduling a non-urgent medical consultation and continue monitoring your symptoms.",
      safetyNotes,
      disclaimer: MEDICAL_DISCLAIMER
    };
  }

  safetyNotes.push("No urgent warning signs were identified from the provided information.");
  return {
    urgencyLevel: "Low",
    recommendedAction: "Use supportive care, rest, hydration, and monitor for any new or worsening symptoms.",
    safetyNotes,
    disclaimer: MEDICAL_DISCLAIMER
  };
}

module.exports = {
  MEDICAL_DISCLAIMER,
  analyzeTriage
};
