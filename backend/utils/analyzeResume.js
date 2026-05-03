// const fetch = require("node-fetch");

// const API_KEY = process.env.GEMINI_API_KEY;

// async function analyzeResume(text) {
//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           contents: [
//             {
//               parts: [
//                 {
//                   text: `
// You are an expert HR recruiter.

// IMPORTANT:
// Return ONLY valid JSON. No explanation. No text outside JSON.

// Format:
// {
//   "score": number,
//   "summary": string,
//   "skills": [],
//   "strengths": [],
//   "weaknesses": [],
//   "suggestions": []
// }

// Resume:
// ${text}
//                   `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     const data = await response.json();

//     const rawText =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

//     console.log("🔍 RAW AI RESPONSE:\n", rawText); // 👈 IMPORTANT DEBUG

//     // Extract JSON safely
//     const jsonMatch = rawText.match(/\{[\s\S]*\}/);

//     if (!jsonMatch) {
//       throw new Error("No JSON found in AI response");
//     }

//     return JSON.parse(jsonMatch[0]);

//   } catch (err) {
//     console.error("❌ Gemini Error:", err.message);
//     throw new Error("AI analysis failed");
//   }
// }

// module.exports = analyzeResume;



const fetch = require("node-fetch");

const API_KEY = process.env.GEMINI_API_KEY;

async function analyzeResume(text) {
  try {
    if (!API_KEY) {
      throw new Error("GEMINI_API_KEY is missing from environment variables.");
    }

    // 👇 CHANGED 'gemini-1.5-flash' to 'gemini-2.5-flash' 👇
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `
You are an expert HR recruiter.

IMPORTANT:
Return ONLY valid JSON. No explanation. No text outside JSON.

Format:
{
  "score": number,
  "summary": string,
  "skills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

Resume:
${text}
                  `,
                },
              ],
            },
          ]
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Google API Error Details:", JSON.stringify(data, null, 2));
      throw new Error(data?.error?.message || "API request failed with status " + response.status);
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    console.log("🔍 RAW AI RESPONSE:\n", rawText);

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("No JSON found in AI response");
    }

    return JSON.parse(jsonMatch[0]);

  } catch (err) {
    console.error("❌ Gemini Error:", err.message);
    throw new Error("AI analysis failed");
  }
}

module.exports = analyzeResume;