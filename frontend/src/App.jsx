import React, { useState } from "react";
import axios from "axios";
import UploadZone from "./components/UploadZone";
import ResultsPanel from "./components/ResultsPanel";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const STAGES = [
  { label: "Uploading file...", duration: 800 },
  { label: "Extracting text from resume...", duration: 1000 },
  { label: "Sending to AI for analysis...", duration: 2000 },
  { label: "Generating insights...", duration: 1500 },
];

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const simulateLoadingStages = () => {
    let delay = 0;
    STAGES.forEach((stage) => {
      setTimeout(() => setLoadingStage(stage.label), delay);
      delay += stage.duration;
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);
    setResult(null);
    simulateLoadingStages();

    const formData = new FormData();
    formData.append("resume", selectedFile);

    try {
      const response = await axios.post(`${API_URL}/analyze-resume`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000, // 60 second timeout for AI response
      });

      setResult(response.data);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
      setLoadingStage("");
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 text-lg">ResumeAI</span>
          </div>
          {result && (
            <button
              onClick={handleReset}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0114.134-5.614M20 15A9 9 0 015.866 20.614" />
              </svg>
              Analyze another
            </button>
          )}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Hero */}
        {!result && (
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              AI Resume Analyzer
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Upload your resume and get an instant score, skill breakdown, and
              actionable feedback powered by GPT-4.
            </p>
          </div>
        )}

        {/* Upload section */}
        {!result && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <UploadZone
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
              isLoading={isLoading}
            />

            {/* Error message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Analyze button */}
            <button
              onClick={handleAnalyze}
              disabled={!selectedFile || isLoading}
              className={`w-full py-4 rounded-xl font-semibold text-white text-base transition-all
                ${selectedFile && !isLoading
                  ? "bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-sm"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  {loadingStage || "Analyzing..."}
                </span>
              ) : (
                "Analyze Resume →"
              )}
            </button>

            {/* What we check */}
            {!selectedFile && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  ["📊", "Resume scoring (0-100)"],
                  ["🛠️", "Skill extraction"],
                  ["✅", "Strengths analysis"],
                  ["💡", "Improvement tips"],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {result && (
          <ResultsPanel result={result} fileName={selectedFile?.name} />
        )}
      </main>
    </div>
  );
}
