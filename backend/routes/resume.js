const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const extractText = require("../utils/extractText");
const analyzeResume = require("../utils/analyzeResume");
const Resume = require("../models/Resume");

/**
 * POST /api/analyze-resume
 */
router.post("/analyze-resume", upload.single("resume"), async (req, res) => {
  try {
    // 1. Validate file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const { originalname, buffer, mimetype, size } = req.file;

    console.log(`📄 File: ${originalname} (${(size / 1024).toFixed(1)} KB)`);

    // 2. Extract text
    const extractedText = await extractText(buffer, mimetype);

    if (!extractedText || extractedText.length < 50) {
      return res.status(400).json({
        success: false,
        message: "Could not extract enough text from resume",
      });
    }

    console.log(`✅ Extracted ${extractedText.length} characters`);

    // 3. Analyze with AI
    const analysis = await analyzeResume(extractedText);

    console.log(`✅ Score: ${analysis.score}`);

    // 4. Save to DB
    const savedResume = await Resume.create({
      fileName: originalname,
      fileType: mimetype.includes("pdf") ? "pdf" : "docx",
      extractedText: extractedText.slice(0, 10000),

      score: analysis.score || 0,
      summary: analysis.summary || "",
      skills: analysis.skills || [],
      strengths: analysis.strengths || [],
      weaknesses: analysis.weaknesses || [],
      suggestions: analysis.suggestions || [],
    });

    // 5. Response
    res.json({
      success: true,
      id: savedResume._id,
      fileName: originalname,

      score: savedResume.score,
      summary: savedResume.summary,
      skills: savedResume.skills,
      strengths: savedResume.strengths,
      weaknesses: savedResume.weaknesses,
      suggestions: savedResume.suggestions,

      analyzedAt: savedResume.createdAt,
    });
  } catch (err) {
    console.error("❌ Error:", err.message);

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large (max 5MB)",
      });
    }

    res.status(500).json({
      success: false,
      message: err.message || "Server error",
    });
  }
});

module.exports = router;