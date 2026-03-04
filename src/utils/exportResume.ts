import { ResumeData } from "@/context/ResumeContext";

/**
 * Generate clean plain-text version of resume for clipboard copying
 */
export function generatePlainText(resume: ResumeData): string {
  const lines: string[] = [];

  // Name
  if (resume.personalInfo.name) {
    lines.push(resume.personalInfo.name);
  }

  // Contact Information
  const contactParts: string[] = [];
  if (resume.personalInfo.email) contactParts.push(resume.personalInfo.email);
  if (resume.personalInfo.phone) contactParts.push(resume.personalInfo.phone);
  if (resume.personalInfo.location) contactParts.push(resume.personalInfo.location);
  
  if (contactParts.length > 0) {
    lines.push(contactParts.join(" | "));
  }

  // Links
  const links: string[] = [];
  if (resume.links.github) links.push(`GitHub: ${resume.links.github}`);
  if (resume.links.linkedin) links.push(`LinkedIn: ${resume.links.linkedin}`);
  
  if (links.length > 0) {
    lines.push("");
    lines.push(...links);
  }

  // Summary
  if (resume.summary) {
    lines.push("");
    lines.push("SUMMARY");
    lines.push(resume.summary);
  }

  // Education
  if (resume.education.length > 0) {
    lines.push("");
    lines.push("EDUCATION");
    resume.education.forEach(edu => {
      let eduLine = edu.school;
      if (edu.degree || edu.field) {
        eduLine += ` — ${edu.degree}${edu.degree && edu.field ? ", " : ""}${edu.field}`;
      }
      if (edu.startYear || edu.endYear) {
        eduLine += ` (${edu.startYear}${edu.startYear && edu.endYear ? "–" : ""}${edu.endYear})`;
      }
      lines.push(eduLine);
    });
  }

  // Experience
  if (resume.experience.length > 0) {
    lines.push("");
    lines.push("EXPERIENCE");
    resume.experience.forEach(exp => {
      let expLine = exp.role;
      if (exp.company) expLine += ` at ${exp.company}`;
      if (exp.startDate || exp.endDate) {
        expLine += ` (${exp.startDate}${exp.startDate && (exp.endDate || exp.current) ? " – " : ""}${exp.current ? "Present" : exp.endDate})`;
      }
      lines.push(expLine);
      
      if (exp.description) {
        // Split description into bullets and format
        const bullets = exp.description.split(/[\n.]/).filter(b => b.trim().length > 0);
        bullets.forEach(bullet => {
          lines.push(`  • ${bullet.trim()}`);
        });
      }
    });
  }

  // Projects
  if (resume.projects.length > 0) {
    lines.push("");
    lines.push("PROJECTS");
    resume.projects.forEach(proj => {
      let projLine = proj.title;
      if (proj.liveUrl) projLine += ` — Live: ${proj.liveUrl.replace("https://", "")}`;
      if (proj.githubUrl) projLine += ` — GitHub: ${proj.githubUrl.replace("https://", "")}`;
      lines.push(projLine);
      
      if (proj.description) {
        const bullets = proj.description.split(/[\n.]/).filter(b => b.trim().length > 0);
        bullets.forEach(bullet => {
          lines.push(`  • ${bullet.trim()}`);
        });
      }
      
      if (proj.techStack && proj.techStack.length > 0) {
        lines.push(`  Tech: ${proj.techStack.join(", ")}`);
      }
    });
  }

  // Skills
  const allSkills = [
    ...resume.skills.technical,
    ...resume.skills.soft,
    ...resume.skills.tools
  ];
  if (allSkills.length > 0) {
    lines.push("");
    lines.push("SKILLS");
    lines.push(allSkills.join(", "));
  }

  return lines.join("\n");
}

/**
 * Copy resume text to clipboard with fallback for older browsers
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    // Modern API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    // Fallback for older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  } catch (error) {
    console.error("Failed to copy:", error);
    return false;
  }
}
