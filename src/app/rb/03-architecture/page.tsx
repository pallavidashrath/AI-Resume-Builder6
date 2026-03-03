"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Design the system architecture for AI Resume Builder:

1. Frontend: Next.js with TypeScript and Tailwind CSS
2. Backend: API routes for AI integration
3. Database: PostgreSQL for user data and resumes
4. AI: OpenAI API for content generation
5. Storage: AWS S3 for resume PDFs
6. Auth: NextAuth.js for authentication

Create a high-level architecture diagram showing component interactions.`;

export default function ArchitecturePage() {
  const isAllowed = useStepGuard(3);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={3}
      title="Step 3: Architecture Design"
      description="Define the technical architecture and technology stack"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Technology Stack</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-blue-400 mb-2">Frontend</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Next.js 14 (App Router)</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>React Hook Form</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-green-400 mb-2">Backend</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Next.js API Routes</li>
                <li>Prisma ORM</li>
                <li>PostgreSQL</li>
                <li>Redis (caching)</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-purple-400 mb-2">AI & Services</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>OpenAI GPT-4 API</li>
                <li>AWS S3 (storage)</li>
                <li>Vercel (hosting)</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-orange-400 mb-2">Authentication</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>NextAuth.js</li>
                <li>JWT tokens</li>
                <li>OAuth providers</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">System Components</h2>
          <div className="space-y-3">
            {[
              { name: "Resume Editor", desc: "WYSIWYG editor for resume content" },
              { name: "AI Assistant", desc: "Generates and optimizes resume content" },
              { name: "Template Engine", desc: "Renders resumes in different layouts" },
              { name: "PDF Generator", desc: "Exports resumes to PDF format" },
              { name: "User Dashboard", desc: "Manage multiple resumes and versions" },
            ].map((comp) => (
              <div key={comp.name} className="flex items-center gap-4 bg-slate-800/50 rounded-lg p-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <span className="text-white font-medium">{comp.name}</span>
                  <span className="text-slate-400 text-sm ml-2">— {comp.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PremiumLayout>
  );
}
