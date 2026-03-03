"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Conduct market research for the AI Resume Builder:

1. Identify 3-5 competitor resume builders
2. Analyze their strengths and weaknesses
3. Define our unique value proposition
4. Identify target market segments

Competitors: Resume.io, Zety, Canva, Novoresume
Differentiator: AI-powered content generation with personalized suggestions`;

export default function MarketPage() {
  const isAllowed = useStepGuard(2);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={2}
      title="Step 2: Market Research"
      description="Analyze competitors and define market positioning"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Competitor Analysis</h2>
          <div className="grid gap-4">
            {[
              { name: "Resume.io", strength: "Great templates", weakness: "Limited AI features" },
              { name: "Zety", strength: "Strong guidance", weakness: "Expensive subscription" },
              { name: "Canva", strength: "Design flexibility", weakness: "Not ATS-optimized" },
              { name: "Novoresume", strength: "ATS-friendly", weakness: "Limited free version" },
            ].map((comp) => (
              <div key={comp.name} className="bg-slate-800/50 rounded-lg p-4">
                <h3 className="font-medium text-white">{comp.name}</h3>
                <div className="mt-2 text-sm text-slate-400">
                  <span className="text-green-400">Strength:</span> {comp.strength}
                  <br />
                  <span className="text-red-400">Weakness:</span> {comp.weakness}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Target Market Segments</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-white mb-2">Recent Graduates</h3>
              <p className="text-sm text-slate-400">First-time job seekers needing guidance on resume creation</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-white mb-2">Career Changers</h3>
              <p className="text-sm text-slate-400">Professionals transitioning to new industries</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-white mb-2">Freelancers</h3>
              <p className="text-sm text-slate-400">Need multiple resume versions for different clients</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h3 className="font-medium text-white mb-2">Remote Workers</h3>
              <p className="text-sm text-slate-400">Applying to global opportunities</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Unique Value Proposition</h2>
          <p className="text-slate-300 leading-relaxed">
            AI-powered resume builder that not only formats but intelligently writes and optimizes content 
            based on job descriptions, providing personalized suggestions for each section.
          </p>
        </section>
      </div>
    </PremiumLayout>
  );
}
