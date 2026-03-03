"use client";

import { useResume } from "@/context/ResumeContext";

export default function ResumePreview() {
  const { resume } = useResume();
  const { personalInfo, summary, education, experience, projects, skills, links } = resume;

  const hasAnyContent =
    personalInfo.name ||
    summary ||
    education.length > 0 ||
    experience.length > 0 ||
    projects.length > 0 ||
    skills ||
    links.github ||
    links.linkedin;

  if (!hasAnyContent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-neutral-300 gap-3 py-20">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-sm font-medium">Your resume preview will appear here</p>
        <p className="text-xs text-neutral-400">Fill in the form or load sample data</p>
      </div>
    );
  }

  const skillList = skills ? skills.split(",").map((s) => s.trim()).filter(Boolean) : [];

  return (
    <div className="font-serif text-neutral-900 text-sm leading-relaxed">
      {/* Header */}
      {(personalInfo.name || personalInfo.email || personalInfo.phone || personalInfo.location) && (
        <div className="mb-5 pb-4 border-b border-neutral-300">
          {personalInfo.name && (
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 mb-1">
              {personalInfo.name}
            </h1>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {links.github && (
              <span className="truncate max-w-[160px]">{links.github.replace("https://", "")}</span>
            )}
            {links.linkedin && (
              <span className="truncate max-w-[160px]">{links.linkedin.replace("https://", "")}</span>
            )}
          </div>
        </div>
      )}

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
            Summary
          </h2>
          <p className="text-xs text-neutral-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    {exp.role && <p className="font-semibold text-xs text-neutral-900">{exp.role}</p>}
                    {exp.company && <p className="text-xs text-neutral-600">{exp.company}</p>}
                  </div>
                  <p className="text-xs text-neutral-400 shrink-0 ml-2">
                    {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? " – " : ""}
                    {exp.current ? "Present" : exp.endDate}
                  </p>
                </div>
                {exp.description && (
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  {edu.school && <p className="font-semibold text-xs text-neutral-900">{edu.school}</p>}
                  {(edu.degree || edu.field) && (
                    <p className="text-xs text-neutral-600">
                      {edu.degree}{edu.degree && edu.field ? ", " : ""}{edu.field}
                    </p>
                  )}
                </div>
                <p className="text-xs text-neutral-400 shrink-0 ml-2">
                  {edu.startYear}{edu.startYear && edu.endYear ? " – " : ""}{edu.endYear}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-start">
                  {proj.name && <p className="font-semibold text-xs text-neutral-900">{proj.name}</p>}
                  {proj.url && (
                    <p className="text-xs text-neutral-400 shrink-0 ml-2 truncate max-w-[140px]">
                      {proj.url.replace("https://", "")}
                    </p>
                  )}
                </div>
                {proj.description && (
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillList.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skillList.map((skill, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-neutral-100 text-neutral-700 text-xs rounded border border-neutral-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
