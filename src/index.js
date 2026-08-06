require("dotenv").config();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const requireDatabase = require("./middleware/dbMiddleware");
const symptomRoutes = require("./routes/symptomRoutes");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const clientUrls = (process.env.CLIENT_URL || "http://localhost:3000,http://127.0.0.1:3000")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || clientUrls.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

function healthResponse(req, res) {
  res.status(200).json({
    status: "ok",
    service: "AI Health Symptom Triage API",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
}

app.get("/api", healthResponse);
app.get("/api/health", healthResponse);

app.use("/api/auth", requireDatabase, authRoutes);
app.use("/api/symptoms", requireDatabase, symptomRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource id" });
  }

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "Duplicate value already exists" });
  }

  return res.status(error.statusCode || 500).json({
    message: error.message || "Server error"
  });
});

async function startServer() {
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });

  try {
    await connectDB();
  } catch {
    console.warn("API is running, but database-backed routes will fail until MongoDB is available.");
  }
}
app.get("/api/test", (req, res) => {
  res.json({ message: "API working" });
});

startServer();
