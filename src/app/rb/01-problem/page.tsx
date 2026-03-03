"use client";

import { PremiumLayout } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Define the core problem for the AI Resume Builder:

1. What pain points do job seekers face when creating resumes?
2. How can AI help automate and improve resume creation?
3. What features should the MVP include?

Target users: Job seekers, career changers, recent graduates
Key features: AI-powered content generation, template selection, PDF export`;

export default function ProblemPage() {
  return (
    <PremiumLayout
      stepNumber={1}
      title="Step 1: Problem Definition"
      description="Define the core problem and user pain points for the AI Resume Builder"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Problem Statement</h2>
          <p className="text-slate-300 leading-relaxed">
            Job seekers struggle to create professional, ATS-friendly resumes that effectively showcase their skills and experience. 
            Many lack design skills, writing expertise, or knowledge of what recruiters look for.
          </p>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">User Pain Points</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>Difficulty formatting resumes to look professional</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>Unsure what content to include or exclude</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>Time-consuming to customize for each job application</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>Resumes often fail ATS (Applicant Tracking Systems)</span>
            </li>
          </ul>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Solution Hypothesis</h2>
          <p className="text-slate-300 leading-relaxed">
            An AI-powered resume builder that guides users through creating professional resumes with intelligent suggestions, 
            modern templates, and ATS optimization.
          </p>
        </section>
      </div>
    </PremiumLayout>
  );
}
