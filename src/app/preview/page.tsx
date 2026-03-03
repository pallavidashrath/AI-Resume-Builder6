"use client";

import Link from "next/link";
import { useResume } from "@/context/ResumeContext";

export default function PreviewPage() {
  const { resume } = useResume();
  const { personalInfo, summary, education, experience, projects, skills, links } = resume;
  const skillList = skills ? skills.split(",").map((s) => s.trim()).filter(Boolean) : [];

  const hasContent = personalInfo.name || summary || experience.length > 0 || education.length > 0;

  return (
    <div className="min-h-screen bg-neutral-100 pt-14">
      {/* Toolbar */}
      <div className="bg-white border-b border-neutral-100 px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-neutral-900">Resume Preview</h1>
            <p className="text-xs text-neutral-400 mt-0.5">Clean, ATS-friendly layout</p>
          </div>
          <Link
            href="/builder"
            className="flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 transition-colors hover:border-neutral-400"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            Back to Builder
          </Link>
        </div>
      </div>

      {/* Resume sheet */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {!hasContent ? (
          <div className="bg-white rounded-lg border border-neutral-200 p-16 text-center">
            <p className="text-sm text-neutral-400 mb-4">No resume data yet.</p>
            <Link
              href="/builder"
              className="px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-700 transition-colors"
            >
              Go to Builder
            </Link>
          </div>
        ) : (
          <div className="bg-white shadow-sm border border-neutral-100 rounded-lg">
            {/* Print-like A4 sheet */}
            <div className="p-12 max-w-[700px] mx-auto">

              {/* Header */}
              <div className="mb-8 pb-6 border-b border-neutral-200">
                {personalInfo.name && (
                  <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">
                    {personalInfo.name}
                  </h1>
                )}
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-500">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                  {links.github && (
                    <span>{links.github.replace("https://", "")}</span>
                  )}
                  {links.linkedin && (
                    <span>{links.linkedin.replace("https://", "")}</span>
                  )}
                </div>
              </div>

              {/* Summary */}
              {summary && (
                <section className="mb-7">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-3">
                    Summary
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed">{summary}</p>
                </section>
              )}

              {/* Experience */}
              {experience.length > 0 && (
                <section className="mb-7">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-4">
                    Experience
                  </h2>
                  <div className="space-y-5">
                    {experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                          <div>
                            {exp.role && (
                              <span className="text-sm font-semibold text-neutral-900">{exp.role}</span>
                            )}
                            {exp.company && (
                              <span className="text-sm text-neutral-500 ml-2">— {exp.company}</span>
                            )}
                          </div>
                          <span className="text-xs text-neutral-400 shrink-0 ml-4">
                            {exp.startDate}
                            {exp.startDate && (exp.endDate || exp.current) ? " – " : ""}
                            {exp.current ? "Present" : exp.endDate}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-xs text-neutral-600 leading-relaxed mt-1">{exp.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Education */}
              {education.length > 0 && (
                <section className="mb-7">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-4">
                    Education
                  </h2>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-start">
                        <div>
                          {edu.school && (
                            <p className="text-sm font-semibold text-neutral-900">{edu.school}</p>
                          )}
                          {(edu.degree || edu.field) && (
                            <p className="text-xs text-neutral-500">
                              {edu.degree}{edu.degree && edu.field ? ", " : ""}{edu.field}
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-neutral-400 shrink-0 ml-4">
                          {edu.startYear}{edu.startYear && edu.endYear ? " – " : ""}{edu.endYear}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Projects */}
              {projects.length > 0 && (
                <section className="mb-7">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-4">
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-baseline mb-0.5">
                          {proj.name && (
                            <span className="text-sm font-semibold text-neutral-900">{proj.name}</span>
                          )}
                          {proj.url && (
                            <span className="text-xs text-neutral-400 shrink-0 ml-4">
                              {proj.url.replace("https://", "")}
                            </span>
                          )}
                        </div>
                        {proj.description && (
                          <p className="text-xs text-neutral-600 leading-relaxed">{proj.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Skills */}
              {skillList.length > 0 && (
                <section>
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 mb-3">
                    Skills
                  </h2>
                  <p className="text-sm text-neutral-700">{skillList.join(" · ")}</p>
                </section>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
