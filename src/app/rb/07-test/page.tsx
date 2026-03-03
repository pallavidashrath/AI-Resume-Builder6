"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Test the AI Resume Builder:

1. Unit tests for utility functions
2. Integration tests for API routes
3. E2E tests for user flows
4. Cross-browser testing
5. Mobile responsiveness testing
6. Performance testing
7. Security audit

Use Jest, React Testing Library, and Playwright.`;

export default function TestPage() {
  const isAllowed = useStepGuard(7);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={7}
      title="Step 7: Test"
      description="Comprehensive testing of the application"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Testing Strategy</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-blue-400 mb-2">Unit Tests</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Form validation logic</li>
                <li>AI prompt builders</li>
                <li>Data transformers</li>
                <li>Utility functions</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-green-400 mb-2">Integration Tests</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>API route handlers</li>
                <li>Database operations</li>
                <li>AI service integration</li>
                <li>Auth flow</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-purple-400 mb-2">E2E Tests</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Complete user journey</li>
                <li>Resume creation flow</li>
                <li>Export functionality</li>
                <li>Error handling</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-orange-400 mb-2">Manual Tests</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Mobile responsiveness</li>
                <li>Cross-browser (Chrome, FF, Safari)</li>
                <li>Accessibility (a11y)</li>
                <li>Performance audit</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Test Cases</h2>
          <div className="space-y-3">
            {[
              { name: "User can sign up and log in", type: "E2E", priority: "High" },
              { name: "User can create a new resume", type: "E2E", priority: "High" },
              { name: "AI generates relevant content", type: "Integration", priority: "High" },
              { name: "PDF exports correctly", type: "E2E", priority: "High" },
              { name: "Form validation works", type: "Unit", priority: "Medium" },
              { name: "Mobile layout is responsive", type: "Manual", priority: "Medium" },
              { name: "API rate limiting works", type: "Integration", priority: "Medium" },
            ].map((test, i) => (
              <div key={i} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-1 rounded font-medium ${
                      test.type === "E2E"
                        ? "bg-purple-500/20 text-purple-400"
                        : test.type === "Unit"
                        ? "bg-blue-500/20 text-blue-400"
                        : test.type === "Integration"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-orange-500/20 text-orange-400"
                    }`}
                  >
                    {test.type}
                  </span>
                  <span className="text-slate-300">{test.name}</span>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    test.priority === "High"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {test.priority}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PremiumLayout>
  );
}
