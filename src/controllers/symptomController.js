const SymptomReport = require("../models/SymptomReport");
const { generateTriageExplanation } = require("../services/aiService");
const { generateReportPdf } = require("../services/pdfService");
const { analyzeTriage } = require("../utils/triageRules");

async function analyze(req, res, next) {
  try {
    const {
      patientInfo = {},
      symptoms,
      durationDays = 1,
      severity = 1,
      temperatureF,
      medicalHistory = {}
    } = req.body;

    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({ message: "At least one symptom is required" });
    }

    const triageInput = {
      symptoms,
      durationDays,
      severity,
      temperatureF,
      medicalHistory
    };

    const ruleResult = analyzeTriage(triageInput);
    const aiResult = await generateTriageExplanation(
      {
        patientInfo,
        ...triageInput
      },
      ruleResult
    );

    const finalRiskLevel = ruleResult.urgencyLevel === "Emergency"
      ? "Emergency"
      : aiResult.riskLevel || ruleResult.urgencyLevel;

    const result = {
      riskLevel: finalRiskLevel,
      urgencyLevel: finalRiskLevel,
      possibleCauses: aiResult.possibleCauses,
      recommendation: aiResult.recommendation || ruleResult.recommendedAction,
      recommendedAction: aiResult.recommendation || ruleResult.recommendedAction,
      emergencySigns: aiResult.emergencySigns,
      explanation: aiResult.explanation,
      safetyNotes: ruleResult.safetyNotes,
      disclaimer: aiResult.disclaimer || ruleResult.disclaimer,
      aiSource: aiResult.source || "fallback"
    };

    const report = await SymptomReport.create({
      user: req.user._id,
      patientInfo,
      symptoms,
      durationDays,
      severity,
      temperatureF,
      medicalHistory,
      result
    });

    return res.status(201).json({ report });
  } catch (error) {
    return next(error);
  }
}

async function history(req, res, next) {
  try {
    const reports = await SymptomReport.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ reports });
  } catch (error) {
    return next(error);
  }
}

async function getReportById(req, res, next) {
  try {
    const report = await SymptomReport.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.status(200).json({ report });
  } catch (error) {
    return next(error);
  }
}

async function deleteReport(req, res, next) {
  try {
    const report = await SymptomReport.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.status(200).json({ message: "Report deleted successfully" });
  } catch (error) {
    return next(error);
  }
}

async function downloadReportPdf(req, res, next) {
  try {
    const report = await SymptomReport.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    const pdfBuffer = await generateReportPdf(report);
    const filename = `symptom-report-${report._id}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Content-Length", pdfBuffer.length);
    return res.status(200).send(pdfBuffer);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  analyze,
  history,
  getReportById,
  deleteReport,
  downloadReportPdf
};
