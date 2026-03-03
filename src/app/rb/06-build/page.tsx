"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Build the AI Resume Builder in Lovable:

1. Create project in Lovable with Next.js template
2. Set up authentication with NextAuth.js
3. Build dashboard with resume list
4. Create resume editor with form sections
5. Integrate AI content generation
6. Add template selection
7. Implement PDF export

Focus on core functionality first, polish later.`;

export default function BuildPage() {
  const isAllowed = useStepGuard(6);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={6}
      title="Step 6: Build"
      description="Implement the application in Lovable"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Build Checklist</h2>
          <div className="space-y-3">
            {[
              { task: "Set up Lovable project", done: true },
              { task: "Configure Next.js + TypeScript", done: true },
              { task: "Implement authentication", done: false },
              { task: "Create dashboard layout", done: false },
              { task: "Build resume editor", done: false },
              { task: "Add AI integration", done: false },
              { task: "Implement templates", done: false },
              { task: "Add PDF export", done: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center ${
                    item.done
                      ? "bg-green-500 border-green-500"
                      : "border-slate-600"
                  }`}
                >
                  {item.done && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={item.done ? "text-slate-400 line-through" : "text-slate-300"}>
                  {item.task}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Key Implementation Notes</h2>
          <div className="space-y-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-blue-400 mb-2">Authentication Setup</h3>
              <p className="text-sm text-slate-300">
                Use NextAuth.js with Google and GitHub OAuth providers. Store session in JWT.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-green-400 mb-2">AI Integration</h3>
              <p className="text-sm text-slate-300">
                Create API route for OpenAI calls. Implement rate limiting and caching.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-purple-400 mb-2">PDF Generation</h3>
              <p className="text-sm text-slate-300">
                Use react-pdf or puppeteer for server-side PDF generation from HTML templates.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PremiumLayout>
  );
}
