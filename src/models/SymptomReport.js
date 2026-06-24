const mongoose = require("mongoose");

const symptomReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    patientInfo: {
      age: Number,
      gender: String,
      weight: Number,
      height: Number,
      bloodGroup: String
    },
    symptoms: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: "At least one symptom is required"
      }
    },
    durationDays: {
      type: Number,
      default: 1,
      min: 0
    },
    severity: {
      type: Number,
      default: 1,
      min: 1,
      max: 10
    },
    temperatureF: Number,
    medicalHistory: {
      diabetes: { type: Boolean, default: false },
      hypertension: { type: Boolean, default: false },
      heartDisease: { type: Boolean, default: false },
      pregnancy: { type: Boolean, default: false },
      smoking: { type: Boolean, default: false },
      alcohol: { type: Boolean, default: false },
      currentMedications: { type: String, default: "" },
      allergies: { type: String, default: "" }
    },
    result: {
      riskLevel: {
        type: String,
        enum: ["Low", "Moderate", "High", "Emergency"]
      },
      urgencyLevel: {
        type: String,
        enum: ["Low", "Moderate", "High", "Emergency"],
        required: true
      },
      possibleCauses: {
        type: [String],
        default: []
      },
      recommendation: String,
      recommendedAction: {
        type: String,
        required: true
      },
      emergencySigns: {
        type: [String],
        default: []
      },
      explanation: String,
      safetyNotes: {
        type: [String],
        default: []
      },
      disclaimer: {
        type: String,
        required: true
      },
      aiSource: {
        type: String,
        enum: ["ai", "fallback"],
        default: "fallback"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SymptomReport", symptomReportSchema);
