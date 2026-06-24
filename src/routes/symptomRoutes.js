const express = require("express");
const {
  analyze,
  deleteReport,
  downloadReportPdf,
  getReportById,
  history
} = require("../controllers/symptomController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/analyze", analyze);
router.get("/history", history);
router.get("/:id/pdf", downloadReportPdf);
router.get("/:id", getReportById);
router.delete("/:id", deleteReport);

module.exports = router;
