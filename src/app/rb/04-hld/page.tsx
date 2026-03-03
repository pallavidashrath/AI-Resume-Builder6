"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Create High-Level Design for AI Resume Builder:

1. User flows: Registration → Dashboard → Create Resume → Edit → Export
2. Database schema: Users, Resumes, Templates, Sections
3. API endpoints: /api/resumes, /api/ai/generate, /api/export/pdf
4. Key components: ResumeForm, TemplatePicker, AIChat, PDFPreview
5. State management: React Context for global state

Focus on user experience and data flow.`;

export default function HLDPage() {
  const isAllowed = useStepGuard(4);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={4}
      title="Step 4: High-Level Design"
      description="Design user flows and system interactions"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">User Flow</h2>
          <div className="flex items-center gap-2 flex-wrap">
            {["Sign Up", "Dashboard", "Select Template", "Fill Details", "AI Assist", "Preview", "Export PDF"].map(
              (step, i, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                    {step}
                  </div>
                  {i < arr.length - 1 && (
                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
              )
            )}
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Database Schema</h2>
          <div className="space-y-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-blue-400 mb-2">Users</h3>
              <code className="text-xs text-slate-300 block">
                id, email, name, createdAt, updatedAt
              </code>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-green-400 mb-2">Resumes</h3>
              <code className="text-xs text-slate-300 block">
                id, userId, title, templateId, content (JSON), createdAt, updatedAt
              </code>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-purple-400 mb-2">Templates</h3>
              <code className="text-xs text-slate-300 block">
                id, name, category, thumbnail, structure (JSON)
              </code>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">API Endpoints</h2>
          <div className="space-y-2">
            {[
              { method: "GET", path: "/api/resumes", desc: "List user resumes" },
              { method: "POST", path: "/api/resumes", desc: "Create new resume" },
              { method: "PUT", path: "/api/resumes/:id", desc: "Update resume" },
              { method: "POST", path: "/api/ai/generate", desc: "Generate content with AI" },
              { method: "POST", path: "/api/export/pdf", desc: "Export resume to PDF" },
            ].map((api) => (
              <div key={`${api.method}-${api.path}`} className="flex items-center gap-4 bg-slate-800/50 rounded-lg p-3">
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${
                    api.method === "GET"
                      ? "bg-green-500/20 text-green-400"
                      : api.method === "POST"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {api.method}
                </span>
                <span className="text-slate-300 font-mono text-sm">{api.path}</span>
                <span className="text-slate-500 text-sm">— {api.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PremiumLayout>
  );
}
