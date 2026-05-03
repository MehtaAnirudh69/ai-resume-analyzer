const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const resumeRoutes = require("./routes/resume");

const app = express();
const PORT = process.env.PORT || 5000;

/* ───────────────────────── DEBUG (IMPORTANT) ───────────────────────── */
console.log("🚀 Starting server...");
console.log("🔍 MONGODB_URI exists?", !!process.env.MONGODB_URI);
console.log("🔍 MONGODB_URI =", process.env.MONGODB_URI);

/* ───────────────────────── MIDDLEWARE ───────────────────────── */
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ───────────────────────── ROUTES ───────────────────────── */
app.use("/api", resumeRoutes);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "AI Resume Analyzer API is running",
  });
});

/* ───────────────────────── ERROR HANDLER ───────────────────────── */
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  res.status(500).json({ error: err.message });
});

/* ───────────────────────── MONGODB CONNECTION ───────────────────────── */
const MONGO_URI =
  process.env.MONGODB_URI ||
  "mongodb://localhost:27017/resume-analyzer";

console.log("🔗 Connecting to MongoDB...");

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:");
    console.error(err.message);

    console.log("\n🧪 QUICK CHECKLIST:");
    console.log("1. Atlas IP whitelist → 0.0.0.0/0");
    console.log("2. Username/password correct");
    console.log("3. DB user has read/write access");
    console.log("4. Internet/VPN not blocking Atlas");

    process.exit(1);
  });