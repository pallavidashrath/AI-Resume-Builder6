"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Ship the AI Resume Builder:

1. Deploy to Vercel production
2. Configure custom domain
3. Set up environment variables
4. Configure database (Supabase/PlanetScale)
5. Set up monitoring (Sentry)
6. Add analytics (PostHog/Plausible)
7. Create launch announcement
8. Submit to directories

Prepare for launch and post-launch monitoring.`;

export default function ShipPage() {
  const isAllowed = useStepGuard(8);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={8}
      title="Step 8: Ship"
      description="Deploy and launch the application"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Pre-Launch Checklist</h2>
          <div className="space-y-3">
            {[
              { task: "Environment variables configured", done: false },
              { task: "Database migrated and seeded", done: false },
              { task: "Authentication providers set up", done: false },
              { task: "AI API keys configured", done: false },
              { task: "Error tracking enabled (Sentry)", done: false },
              { task: "Analytics installed", done: false },
              { task: "Performance optimized", done: false },
              { task: "SEO meta tags added", done: false },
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
          <h2 className="text-lg font-semibold text-white mb-4">Deployment Steps</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-medium text-white">Connect Repository</h3>
                <p className="text-sm text-slate-400">Link GitHub repo to Vercel and configure build settings</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-medium text-white">Configure Environment</h3>
                <p className="text-sm text-slate-400">Add all required env vars in Vercel dashboard</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-medium text-white">Deploy Production</h3>
                <p className="text-sm text-slate-400">Trigger production deployment and verify all features</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-medium text-white">Configure Domain</h3>
                <p className="text-sm text-slate-400">Add custom domain and configure DNS settings</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Post-Launch</h2>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Monitor error logs and performance metrics
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Collect user feedback
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Track conversion funnel
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Plan feature roadmap based on usage
            </li>
          </ul>
        </section>
      </div>
    </PremiumLayout>
  );
}
