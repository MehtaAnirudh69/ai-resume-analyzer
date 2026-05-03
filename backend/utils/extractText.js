const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

async function extractText(buffer, mimetype) {
  try {
    console.log("📥 extractText called with type:", mimetype);

    // ✅ PDF
    if (mimetype === "application/pdf") {
      const data = await pdfParse(buffer);
      console.log("📄 PDF text preview:", data.text.slice(0, 100));
      return data.text;
    }

    // ✅ DOCX
    if (
      mimetype ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimetype.includes("word")
    ) {
      const result = await mammoth.extractRawText({ buffer });
      console.log("📄 DOCX text preview:", result.value.slice(0, 100));
      return result.value;
    }

    throw new Error("Unsupported file type");
  } catch (err) {
    console.error("❌ Extraction Error:", err.message);
    throw new Error("Failed to extract text");
  }
}

module.exports = extractText;