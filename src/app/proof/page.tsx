"use client";

import Link from "next/link";

export default function ProofPage() {
  return (
    <div className="min-h-screen bg-white pt-14">
      {/* Header */}
      <div className="bg-white border-b border-neutral-100 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-base font-semibold text-neutral-900">Proof of Build</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Upload artifacts and submit your completed project</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        {/* Status banner */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4 flex items-start gap-3">
          <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-xs font-semibold text-amber-800">Build in progress</p>
            <p className="text-xs text-amber-700 mt-0.5">Complete all build steps before submitting artifacts here.</p>
          </div>
        </div>

        {/* Artifact upload slots */}
        <div className="bg-white border border-neutral-100 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-100">
            <h2 className="text-sm font-semibold text-neutral-900">Build Artifacts</h2>
            <p className="text-xs text-neutral-400 mt-0.5">Screenshots and links from your Lovable build</p>
          </div>
          <div className="divide-y divide-neutral-50">
            {[
              { step: 1, label: "Problem Definition", tag: "01-problem" },
              { step: 2, label: "Market Research", tag: "02-market" },
              { step: 3, label: "Architecture Design", tag: "03-architecture" },
              { step: 4, label: "High-Level Design", tag: "04-hld" },
              { step: 5, label: "Low-Level Design", tag: "05-lld" },
              { step: 6, label: "Build", tag: "06-build" },
              { step: 7, label: "Test", tag: "07-test" },
              { step: 8, label: "Ship", tag: "08-ship" },
            ].map((item) => (
              <div key={item.step} className="px-6 py-4 flex items-center justify-between hover:bg-neutral-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-bold text-neutral-400">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-800">{item.label}</p>
                    <p className="text-xs text-neutral-400 font-mono">/rb/{item.tag}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-400 font-medium">
                    Pending
                  </span>
                  <button
                    className="text-xs px-3 py-1.5 border border-neutral-200 text-neutral-500 rounded-md hover:border-neutral-400 hover:text-neutral-800 transition-colors"
                    disabled
                  >
                    Upload
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submission links */}
        <div className="bg-white border border-neutral-100 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-100">
            <h2 className="text-sm font-semibold text-neutral-900">Submission Links</h2>
            <p className="text-xs text-neutral-400 mt-0.5">Add your project links once completed</p>
          </div>
          <div className="px-6 py-5 space-y-4">
            {[
              { label: "Lovable Project Link", placeholder: "https://lovable.dev/projects/...", icon: "🔗" },
              { label: "GitHub Repository", placeholder: "https://github.com/username/repo", icon: "🐙" },
              { label: "Deployed Application", placeholder: "https://your-app.vercel.app", icon: "🚀" },
            ].map((field) => (
              <div key={field.label} className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-neutral-500 flex items-center gap-1.5">
                  <span>{field.icon}</span>
                  {field.label}
                </label>
                <input
                  type="url"
                  placeholder={field.placeholder}
                  disabled
                  className="w-full px-3 py-2.5 text-sm border border-neutral-200 rounded-md bg-neutral-50 text-neutral-400 placeholder-neutral-300 cursor-not-allowed"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Submit CTA */}
        <div className="bg-neutral-900 rounded-xl px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Ready to submit?</p>
            <p className="text-xs text-neutral-400 mt-0.5">Complete all 8 steps in the Build Track first</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/rb/01-problem"
              className="px-4 py-2 text-xs font-medium text-neutral-300 hover:text-white border border-neutral-700 hover:border-neutral-500 rounded-lg transition-colors"
            >
              Go to Build Track
            </Link>
            <button
              disabled
              className="px-4 py-2 text-xs font-semibold bg-neutral-700 text-neutral-500 rounded-lg cursor-not-allowed"
            >
              Submit Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
