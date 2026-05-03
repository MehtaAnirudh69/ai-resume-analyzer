import React, { useEffect, useState } from "react";

function getScoreColor(score) {
  if (score >= 80) return { stroke: "#22c55e", text: "text-green-600", label: "Excellent" };
  if (score >= 65) return { stroke: "#3b82f6", text: "text-blue-600", label: "Good" };
  if (score >= 50) return { stroke: "#f59e0b", text: "text-amber-500", label: "Average" };
  if (score >= 35) return { stroke: "#f97316", text: "text-orange-500", label: "Needs Work" };
  return { stroke: "#ef4444", text: "text-red-500", label: "Poor" };
}

export default function ScoreRing({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;
  const { stroke, text, label } = getScoreColor(score);

  useEffect(() => {
    // Count-up animation
    let start = 0;
    const duration = 1200;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [score]);

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="180" height="180" viewBox="0 0 180 180">
        {/* Background track */}
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="12"
        />
        {/* Score fill */}
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 90 90)"
          className="score-ring-fill transition-all duration-1000"
          style={{ strokeDashoffset: offset }}
        />
        {/* Score number */}
        <text
          x="90"
          y="82"
          textAnchor="middle"
          fontSize="36"
          fontWeight="700"
          fill={stroke}
          fontFamily="Inter, sans-serif"
        >
          {animatedScore}
        </text>
        <text
          x="90"
          y="106"
          textAnchor="middle"
          fontSize="13"
          fill="#6b7280"
          fontFamily="Inter, sans-serif"
        >
          out of 100
        </text>
      </svg>
      <span
        className={`text-sm font-semibold px-3 py-1 rounded-full ${text} bg-opacity-10`}
        style={{ background: stroke + "1a" }}
      >
        {label}
      </span>
    </div>
  );
}
