import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-14">
        <div className="max-w-3xl mx-auto text-center">
          {/* Label */}
          <p className="text-xs font-semibold tracking-widest text-neutral-400 uppercase mb-6">
            KodNest Premium · Project 3
          </p>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-neutral-900 leading-tight mb-6">
            Build the Resume That
            <br />
            <span className="text-neutral-500">Gets a Read.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-neutral-500 max-w-xl mx-auto mb-10 leading-relaxed">
            AI-powered. Clean layout. Built to pass ATS and impress recruiters.
            No fluff — just your skills, structured beautifully.
          </p>

          {/* CTA */}
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/builder"
              className="px-8 py-3.5 bg-neutral-900 text-white text-sm font-semibold rounded-lg hover:bg-neutral-700 transition-colors"
            >
              Start Building
            </Link>
            <Link
              href="/preview"
              className="px-8 py-3.5 border border-neutral-200 text-neutral-700 text-sm font-semibold rounded-lg hover:border-neutral-400 hover:bg-neutral-50 transition-colors"
            >
              See Preview
            </Link>
          </div>
        </div>

        {/* Feature strip */}
        <div className="mt-24 w-full max-w-4xl mx-auto border-t border-neutral-100 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 pb-20">
          {[
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              ),
              title: "Clean Structure",
              desc: "Section-by-section builder with live preview as you type.",
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              title: "Instant Preview",
              desc: "See your resume update in real time on the right panel.",
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: "ATS Ready",
              desc: "Clean typography and structured layout that scanners can parse.",
            },
          ].map((feat) => (
            <div key={feat.title} className="flex flex-col items-center text-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600">
                {feat.icon}
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">{feat.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
