import React from "react";
import ScoreRing from "./ScoreRing";

function Section({ title, items, icon, colorClass, delay }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 p-6 shadow-sm fade-in-up ${delay}`}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">{icon}</span>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${colorClass}`} />
            <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillBadge({ skill }) {
  return (
    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
      {skill}
    </span>
  );
}

export default function ResultsPanel({ result, fileName }) {
  const { score, skills, strengths, weaknesses, suggestions } = result;

  return (
    <div className="space-y-6 mt-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Resume Analysis</h2>
        <p className="text-gray-400 text-sm mt-1">{fileName}</p>
      </div>

      {/* Score ring */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col items-center gap-4 fade-in-up delay-1">
        <ScoreRing score={score} />
        <p className="text-gray-500 text-sm max-w-xs text-center">
          This score reflects ATS compatibility, content quality, formatting, and impact of your resume.
        </p>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in-up delay-2">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🛠️</span>
          <h3 className="font-semibold text-gray-800">Detected Skills</h3>
          <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {skills.length} found
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, i) => (
            <SkillBadge key={i} skill={skill} />
          ))}
        </div>
      </div>

      {/* Strengths */}
      <Section
        title="Strengths"
        items={strengths}
        icon="✅"
        colorClass="bg-green-400 mt-1.5"
        delay="delay-3"
      />

      {/* Weaknesses */}
      <Section
        title="Weaknesses"
        items={weaknesses}
        icon="⚠️"
        colorClass="bg-orange-400 mt-1.5"
        delay="delay-4"
      />

      {/* Suggestions */}
      <Section
        title="Suggestions for Improvement"
        items={suggestions}
        icon="💡"
        colorClass="bg-blue-400 mt-1.5"
        delay="delay-5"
      />

      {/* Timestamp */}
      <p className="text-center text-xs text-gray-300 pb-4">
        Analyzed at {new Date(result.analyzedAt).toLocaleString()}
      </p>
    </div>
  );
}
