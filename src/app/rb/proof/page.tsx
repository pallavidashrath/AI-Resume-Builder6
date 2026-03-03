"use client";

import { useBuild } from "@/components/PremiumLayout";
import { useState } from "react";

const STEPS = [
  { name: "Problem Definition", number: 1 },
  { name: "Market Research", number: 2 },
  { name: "Architecture", number: 3 },
  { name: "High-Level Design", number: 4 },
  { name: "Low-Level Design", number: 5 },
  { name: "Build", number: 6 },
  { name: "Test", number: 7 },
  { name: "Ship", number: 8 },
];

export default function ProofPage() {
  const { stepStatuses, lovableLink, setLovableLink, githubLink, setGithubLink, deployLink, setDeployLink } = useBuild();
  const [copied, setCopied] = useState(false);

  const completedSteps = stepStatuses.filter((s) => s.artifactUploaded).length;
  const allStepsComplete = completedSteps === 8;

  const handleCopySubmission = () => {
    const submission = {
      project: "AI Resume Builder — Build Track",
      completedSteps: `${completedSteps}/8`,
      lovableLink,
      githubLink,
      deployLink,
      stepStatuses: stepStatuses.map((s, i) => ({
        step: i + 1,
        completed: s.artifactUploaded,
      })),
    };
    navigator.clipboard.writeText(JSON.stringify(submission, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Top Bar */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold text-lg">AI Resume Builder</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-sm">Project 3 — Proof of Completion</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              allStepsComplete
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
            }`}
          >
            {allStepsComplete ? "Complete" : "In Progress"}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-bold text-white mb-8">Project Proof & Submission</h1>

        {/* Step Status */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Step Status ({completedSteps}/8 Complete)</h2>
          <div className="grid grid-cols-4 gap-4">
            {STEPS.map((step) => {
              const isComplete = stepStatuses[step.number - 1]?.artifactUploaded;
              return (
                <div
                  key={step.number}
                  className={`p-4 rounded-lg border ${
                    isComplete
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-slate-800/50 border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isComplete ? "bg-green-500 text-white" : "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {isComplete ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        step.number
                      )}
                    </div>
                    <span className={`text-sm font-medium ${isComplete ? "text-green-400" : "text-slate-400"}`}>
                      {isComplete ? "Done" : "Pending"}
                    </span>
                  </div>
                  <p className="text-white text-sm">{step.name}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Submission Links */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Submission Links</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Lovable Project Link</label>
              <input
                type="url"
                value={lovableLink}
                onChange={(e) => setLovableLink(e.target.value)}
                placeholder="https://lovable.dev/projects/..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">GitHub Repository Link</label>
              <input
                type="url"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Deployed Application Link</label>
              <input
                type="url"
                value={deployLink}
                onChange={(e) => setDeployLink(e.target.value)}
                placeholder="https://..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </section>

        {/* Copy Button */}
        <button
          onClick={handleCopySubmission}
          disabled={!allStepsComplete}
          className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2 ${
            allStepsComplete
              ? "bg-blue-600 hover:bg-blue-500 text-white"
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }`}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied to Clipboard!
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                />
              </svg>
              Copy Final Submission
            </>
          )}
        </button>

        {!allStepsComplete && (
          <p className="text-center text-slate-500 mt-4 text-sm">
            Complete all 8 steps to enable submission
          </p>
        )}
      </main>
    </div>
  );
}
