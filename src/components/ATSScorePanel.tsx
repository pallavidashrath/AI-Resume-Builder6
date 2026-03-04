"use client";

import { useResume } from "@/context/ResumeContext";
import { computeATSScore } from "@/utils/atsScoring";

export default function ATSScorePanel() {
  const { resume } = useResume();
  const { score, suggestions, improvements } = computeATSScore(resume);

  // Determine color based on score
  const getColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 60) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return "bg-green-600";
    if (score >= 60) return "bg-yellow-600";
    return "bg-red-600";
  };

  const colorClass = getColor(score);
  const barColor = getBarColor(score);

  return (
    <div className={`rounded-lg border p-4 ${colorClass}`}>
      {/* Score Header */}
      <div className="mb-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
          ATS Readiness Score
        </h3>
        
        {/* Score Meter */}
        <div className="flex items-end gap-3 mb-2">
          <span className={`text-4xl font-bold ${colorClass.split(' ')[0]}`}>
            {score}
          </span>
          <span className="text-sm text-neutral-500 pb-1">/ 100</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} transition-all duration-300`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-4 pt-3 border-t border-neutral-200">
          <p className="text-xs font-semibold text-neutral-600 mb-2">Suggestions:</p>
          <ul className="space-y-1.5">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="text-xs text-neutral-600 flex items-start gap-1.5">
                <svg className="w-3 h-3 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Top 3 Improvements */}
      {improvements.length > 0 && (
        <div className="mt-4 pt-3 border-t border-neutral-200">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
            Top 3 Improvements
          </p>
          <ol className="space-y-2 list-decimal list-inside">
            {improvements.map((improvement, index) => (
              <li key={index} className="text-xs text-neutral-700 leading-relaxed pl-1">
                {improvement}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
