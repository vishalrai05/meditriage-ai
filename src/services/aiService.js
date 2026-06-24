const { MEDICAL_DISCLAIMER } = require("../utils/triageRules");

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

function buildFallbackExplanation({ ruleResult, symptoms = [], durationDays, severity, temperatureF }) {
  const emergencySigns = [
    "Chest pain",
    "Breathing difficulty",
    "Unconsciousness",
    "Stroke signs such as facial droop, arm weakness, or speech difficulty",
    "Severe bleeding"
  ];

  return {
    riskLevel: ruleResult.urgencyLevel,
    possibleCauses: [
      "Several non-diagnostic causes may fit these symptoms, such as infection, irritation, dehydration, injury, stress, or another health condition.",
      "A clinician can assess context, exam findings, and tests if needed."
    ],
    recommendation: ruleResult.recommendedAction,
    emergencySigns,
    explanation: `The rule-based triage system rated this as ${ruleResult.urgencyLevel} based on reported symptoms (${symptoms.join(", ")}), duration of ${durationDays || 0} day(s), severity ${severity || 1}/10${temperatureF ? `, and temperature ${temperatureF}F` : ""}. This is not a diagnosis.`,
    disclaimer: MEDICAL_DISCLAIMER,
    source: "fallback"
  };
}

function buildPrompt({ input, ruleResult }) {
  return `
You are a safe medical triage assistant for a healthcare symptom triage app.

Strict safety rules:
- Do NOT diagnose disease.
- Do NOT say the user has a specific condition.
- Only explain urgency level and practical next steps.
- Keep the rule-based risk level authoritative.
- If the rule-based risk is Emergency, the final riskLevel MUST be "Emergency".
- Emergency symptoms include chest pain, breathing difficulty, unconsciousness, stroke signs, and severe bleeding.
- Return JSON only. No markdown. No extra text.

Rule-based triage result:
${JSON.stringify(ruleResult)}

User-provided assessment data:
${JSON.stringify(input)}

Return exactly this JSON shape:
{
  "riskLevel": "Low | Moderate | High | Emergency",
  "possibleCauses": ["non-diagnostic cause category", "non-diagnostic cause category"],
  "recommendation": "next recommended action only",
  "emergencySigns": ["warning sign", "warning sign"],
  "explanation": "brief explanation of why this urgency level and next step were chosen, without diagnosis",
  "disclaimer": "${MEDICAL_DISCLAIMER}"
}
`;
}

function extractJson(text = "") {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error("Empty AI response");
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new Error("AI response did not contain JSON");
    }
    return JSON.parse(trimmed.slice(start, end + 1));
  }
}

function sanitizeAiResult(aiResult, ruleResult) {
  const allowedRiskLevels = ["Low", "Moderate", "High", "Emergency"];
  const riskLevel = ruleResult.urgencyLevel === "Emergency"
    ? "Emergency"
    : allowedRiskLevels.includes(aiResult.riskLevel)
      ? aiResult.riskLevel
      : ruleResult.urgencyLevel;

  return {
    riskLevel,
    possibleCauses: Array.isArray(aiResult.possibleCauses)
      ? aiResult.possibleCauses.map(String).slice(0, 5)
      : [],
    recommendation: String(aiResult.recommendation || ruleResult.recommendedAction),
    emergencySigns: Array.isArray(aiResult.emergencySigns)
      ? aiResult.emergencySigns.map(String).slice(0, 8)
      : [],
    explanation: String(aiResult.explanation || `This is a ${riskLevel} urgency result based on the rule-based triage assessment.`),
    disclaimer: MEDICAL_DISCLAIMER,
    source: "ai"
  };
}

async function callGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Gemini API failed: ${response.status} ${detail}`);
  }

  const payload = await response.json();
  const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
  return extractJson(text);
}

async function generateTriageExplanation(input, ruleResult) {
  const fallback = buildFallbackExplanation({ ...input, ruleResult });

  try {
    const prompt = buildPrompt({ input, ruleResult });
    const aiResult = await callGemini(prompt);
    return sanitizeAiResult(aiResult, ruleResult);
  } catch (error) {
    console.warn("AI explanation fallback used:", error.message);
    return fallback;
  }
}

module.exports = {
  generateTriageExplanation
};
