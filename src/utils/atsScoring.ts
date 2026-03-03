import { ResumeData } from "@/context/ResumeContext";

export interface ATSScoreResult {
  score: number; // 0-100
  suggestions: string[]; // max 3 suggestions
}

/**
 * Compute deterministic ATS Score v1 (0-100) based on resume content.
 */
export function computeATSScore(resume: ResumeData): ATSScoreResult {
  let score = 0;
  const suggestions: string[] = [];

  // +15 if summary length is 40–120 words
  const wordCount = resume.summary.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount >= 40 && wordCount <= 120) {
    score += 15;
  } else if (wordCount < 40) {
    suggestions.push("Write a stronger summary (40–120 words).");
  } else {
    suggestions.push("Shorten your summary to 40–120 words.");
  }

  // +10 if at least 2 projects
  if (resume.projects.length >= 2) {
    score += 10;
  } else {
    suggestions.push("Add at least 2 projects.");
  }

  // +10 if at least 1 experience entry
  if (resume.experience.length >= 1) {
    score += 10;
  } else {
    suggestions.push("Add at least 1 work experience entry.");
  }

  // +10 if skills list has ≥ 8 items
  const skillList = resume.skills.split(",").map((s) => s.trim()).filter(Boolean);
  if (skillList.length >= 8) {
    score += 10;
  } else {
    suggestions.push(`Add more skills (target 8+, currently ${skillList.length}).`);
  }

  // +10 if GitHub or LinkedIn link exists
  if (resume.links.github || resume.links.linkedin) {
    score += 10;
  } else {
    suggestions.push("Add GitHub or LinkedIn profile link.");
  }

  // +15 if any experience/project bullet contains a number (%, X, k, etc.)
  const hasMetrics = [...resume.experience, ...resume.projects].some(
    (item) => /\d+%|\d+k|\$\d+|X\d+|\bx\b.*\d/.test(item.description)
  );
  if (hasMetrics) {
    score += 15;
  } else {
    suggestions.push("Add measurable impact (numbers like %, $, X) in bullets.");
  }

  // +10 if education section has complete fields
  const hasCompleteEducation = resume.education.some(
    (edu) => edu.school && edu.degree && edu.field && edu.startYear && edu.endYear
  );
  if (hasCompleteEducation) {
    score += 10;
  } else if (resume.education.length > 0) {
    suggestions.push("Fill all education fields (school, degree, field, years).");
  }

  // Cap at 100
  score = Math.min(score, 100);

  // Return max 3 suggestions
  return {
    score,
    suggestions: suggestions.slice(0, 3),
  };
}
