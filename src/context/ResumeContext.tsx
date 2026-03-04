"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  url: string;
}

export type TemplateType = "classic" | "modern" | "minimal";

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: string;
  links: {
    github: string;
    linkedin: string;
  };
  template: TemplateType;
}

const LS_KEY = "resumeBuilderData";
const LS_TEMPLATE_KEY = "resumeBuilderTemplate";

const SAMPLE_DATA: ResumeData = {
  personalInfo: {
    name: "Pallavi Dashrath",
    email: "pallavi@example.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
  },
  summary:
    "Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean code, performance optimization, and user-centric design. Delivered 10+ production features that improved user retention by 25%.",
  education: [
    {
      id: "edu-1",
      school: "KodNest Institute of Technology",
      degree: "Bachelor of Engineering",
      field: "Computer Science",
      startYear: "2018",
      endYear: "2022",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "TechCorp Solutions",
      role: "Software Engineer",
      startDate: "Jan 2022",
      endDate: "",
      current: true,
      description:
        "Built and maintained React-based dashboards. Optimized API response times by 40%. Led a team of 3 engineers on a client-facing product.",
    },
    {
      id: "exp-2",
      company: "StartupXYZ",
      role: "Frontend Intern",
      startDate: "Jun 2021",
      endDate: "Dec 2021",
      current: false,
      description:
        "Developed reusable UI components using React and Tailwind CSS. Improved page load speed by 30%.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "AI Resume Builder",
      description:
        "A full-stack resume builder with AI-powered content suggestions, live preview, and PDF export. Reduced resume creation time by 60%.",
      url: "https://github.com/pallavidashrath/AI-Resume-Builder",
    },
    {
      id: "proj-2",
      name: "E-Commerce Dashboard",
      description:
        "Real-time analytics dashboard for 500+ products. Increased sales visibility by 45%.",
      url: "https://github.com/pallavidashrath/ecommerce-dashboard",
    },
  ],
  skills: "React, Next.js, TypeScript, Node.js, PostgreSQL, Tailwind CSS, Git, Docker",
  links: {
    github: "https://github.com/pallavidashrath",
    linkedin: "https://linkedin.com/in/pallavidashrath",
  },
  template: "classic" as TemplateType,
};

const EMPTY_DATA: ResumeData = {
  personalInfo: { name: "", email: "", phone: "", location: "" },
  summary: "",
  education: [],
  experience: [],
  projects: [],
  skills: "",
  links: { github: "", linkedin: "" },
  template: "classic" as TemplateType,
};

function loadFromLocalStorage(): ResumeData {
  if (typeof window === "undefined") return EMPTY_DATA;
  try {
    const raw = localStorage.getItem(LS_KEY);
    const templateRaw = localStorage.getItem(LS_TEMPLATE_KEY);
    
    // Load template from dedicated key or default to classic
    let template: TemplateType = "classic";
    if (templateRaw && ["classic", "modern", "minimal"].includes(templateRaw)) {
      template = templateRaw as TemplateType;
    }
    
    if (!raw) return { ...EMPTY_DATA, template };
    const parsed = JSON.parse(raw) as ResumeData;
    // Ensure all required keys exist (guard against partial stored data)
    return {
      personalInfo: { ...EMPTY_DATA.personalInfo, ...parsed.personalInfo },
      summary: parsed.summary ?? "",
      education: parsed.education ?? [],
      experience: parsed.experience ?? [],
      projects: parsed.projects ?? [],
      skills: parsed.skills ?? "",
      links: { ...EMPTY_DATA.links, ...parsed.links },
      template: template,
    };
  } catch {
    return EMPTY_DATA;
  }
}

interface ResumeContextType {
  resume: ResumeData;
  setResume: React.Dispatch<React.SetStateAction<ResumeData>>;
  loadSample: () => void;
  clearData: () => void;
  updatePersonalInfo: (field: keyof ResumeData["personalInfo"], value: string) => void;
  updateSummary: (value: string) => void;
  updateSkills: (value: string) => void;
  updateLinks: (field: keyof ResumeData["links"], value: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, field: keyof EducationEntry, value: string) => void;
  removeEducation: (id: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, field: keyof ExperienceEntry, value: string | boolean) => void;
  removeExperience: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, field: keyof ProjectEntry, value: string) => void;
  removeProject: (id: string) => void;
  updateTemplate: (template: TemplateType) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resume, setResume] = useState<ResumeData>(EMPTY_DATA);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage once on client mount
  useEffect(() => {
    const stored = loadFromLocalStorage();
    setResume(stored);
    setHydrated(true);
  }, []);

  // Autosave to localStorage on every change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(resume));
    } catch {
      // ignore quota errors
    }
  }, [resume, hydrated]);

  const loadSample = () => setResume(SAMPLE_DATA);
  const clearData = () => {
    setResume(EMPTY_DATA);
    localStorage.removeItem(LS_KEY);
  };

  const updatePersonalInfo = (field: keyof ResumeData["personalInfo"], value: string) => {
    setResume((prev) => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
  };

  const updateSummary = (value: string) => setResume((prev) => ({ ...prev, summary: value }));
  const updateSkills = (value: string) => setResume((prev) => ({ ...prev, skills: value }));

  const updateLinks = (field: keyof ResumeData["links"], value: string) => {
    setResume((prev) => ({ ...prev, links: { ...prev.links, [field]: value } }));
  };

  const addEducation = () => {
    const newEntry: EducationEntry = {
      id: `edu-${Date.now()}`,
      school: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
    };
    setResume((prev) => ({ ...prev, education: [...prev.education, newEntry] }));
  };

  const updateEducation = (id: string, field: keyof EducationEntry, value: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const removeEducation = (id: string) => {
    setResume((prev) => ({ ...prev, education: prev.education.filter((e) => e.id !== id) }));
  };

  const addExperience = () => {
    const newEntry: ExperienceEntry = {
      id: `exp-${Date.now()}`,
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    setResume((prev) => ({ ...prev, experience: [...prev.experience, newEntry] }));
  };

  const updateExperience = (id: string, field: keyof ExperienceEntry, value: string | boolean) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const removeExperience = (id: string) => {
    setResume((prev) => ({ ...prev, experience: prev.experience.filter((e) => e.id !== id) }));
  };

  const addProject = () => {
    const newEntry: ProjectEntry = {
      id: `proj-${Date.now()}`,
      name: "",
      description: "",
      url: "",
    };
    setResume((prev) => ({ ...prev, projects: [...prev.projects, newEntry] }));
  };

  const updateProject = (id: string, field: keyof ProjectEntry, value: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setResume((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
  };

  const updateTemplate = (template: TemplateType) => {
    localStorage.setItem(LS_TEMPLATE_KEY, template);
    setResume((prev) => ({ ...prev, template }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resume,
        setResume,
        loadSample,
        clearData,
        updatePersonalInfo,
        updateSummary,
        updateSkills,
        updateLinks,
        addEducation,
        updateEducation,
        removeEducation,
        addExperience,
        updateExperience,
        removeExperience,
        addProject,
        updateProject,
        removeProject,
        updateTemplate,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}
