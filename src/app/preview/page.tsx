"use client";

import Link from "next/link";
import { useResume } from "@/context/ResumeContext";
import { TEMPLATE_STYLES } from "@/utils/templateConfig";
import { TemplateType } from "@/context/ResumeContext";
import { generatePlainText, copyToClipboard } from "@/utils/exportResume";
import { useState } from "react";

export default function PreviewPage() {
  const { resume } = useResume();
  const { personalInfo, summary, education, experience, projects, skills, links, template } = resume;
  const skillList = skills ? skills.split(",").map((s) => s.trim()).filter(Boolean) : [];
  
  // Get template styles
  const templateStyles = TEMPLATE_STYLES[template];
  const { updateTemplate } = useResume();
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);

  // Validation: Check for critical missing info
  const hasCriticalMissingInfo = !personalInfo.name || (experience.length === 0 && projects.length === 0);

  // Handle print/PDF
  const handlePrint = () => {
    window.print();
  };

  // Handle copy to clipboard
  const handleCopy = async () => {
    const plainText = generatePlainText(resume);
    const success = await copyToClipboard(plainText);
    
    if (success) {
      setShowCopiedMessage(true);
      setTimeout(() => setShowCopiedMessage(false), 2000);
    }
  };

  // Template tab button component
  const TemplateTab = ({ template, label }: { template: TemplateType; label: string }) => (
    <button
      onClick={() => updateTemplate(template)}
      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors ${
        template === resume.template
          ? "bg-neutral-900 text-white"
          : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400"
      }`}
    >
      {label}
    </button>
  );

  // Export buttons component (hidden in print)
  const ExportButtons = () => (
    <div className="flex gap-2 no-print">
      <button
        onClick={handlePrint}
        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-700 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002-2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
        Print / Save as PDF
      </button>
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-400 text-neutral-700 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
        Copy as Text
      </button>
    </div>
  );

  const hasContent = personalInfo.name || summary || experience.length > 0 || education.length > 0;

  return (
    <div className="min-h-screen bg-neutral-100 pt-14">
      {/* Toolbar */}
      <div className="bg-white border-b border-neutral-100 px-6 py-3 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-neutral-900">Resume Preview</h1>
            <p className="text-xs text-neutral-400 mt-0.5">Clean, ATS-friendly layout</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Export Buttons */}
            <ExportButtons />
            
            {/* Template Selector */}
            <div className="flex gap-2">
              <TemplateTab template="classic" label="Classic" />
              <TemplateTab template="modern" label="Modern" />
              <TemplateTab template="minimal" label="Minimal" />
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
      </div>

      {/* Resume sheet */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Validation Warning (hidden in print) */}
        {hasCriticalMissingInfo && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md no-print">
            <p className="text-xs text-amber-800 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Your resume may look incomplete. Consider adding your name and at least one project or experience.
            </p>
          </div>
        )}

        {/* Copied Message (hidden in print) */}
        {showCopiedMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md no-print">
            <p className="text-xs text-green-800 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Resume copied to clipboard!
            </p>
          </div>
        )}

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
            <div className={`p-12 max-w-[700px] mx-auto ${templateStyles.container}`}>

              {/* Header */}
              <div className={`mb-8 pb-6 border-b border-neutral-200 ${templateStyles.header}`}>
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
                  <h2 className={templateStyles.sectionTitle}>
                    Summary
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed">{summary}</p>
                </section>
              )}

              {/* Experience */}
              {experience.length > 0 && (
                <section className="mb-7">
                  <h2 className={templateStyles.sectionTitle}>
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
                  <h2 className={templateStyles.sectionTitle}>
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
                  <h2 className={templateStyles.sectionTitle}>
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
                  <h2 className={templateStyles.sectionTitle}>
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
