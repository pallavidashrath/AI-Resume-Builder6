"use client";

import { PremiumLayout, useStepGuard } from "@/components/PremiumLayout";

const PROMPT_TEXT = `Create Low-Level Design for AI Resume Builder:

1. Component hierarchy and props interfaces
2. State management details
3. Form validation schemas (Zod)
4. AI prompt engineering structure
5. Error handling and loading states
6. Responsive breakpoints

Include TypeScript interfaces and example implementations.`;

export default function LLDPage() {
  const isAllowed = useStepGuard(5);
  
  if (!isAllowed) return null;
  
  return (
    <PremiumLayout
      stepNumber={5}
      title="Step 5: Low-Level Design"
      description="Detailed component and implementation design"
      promptText={PROMPT_TEXT}
    >
      <div className="space-y-6">
        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Component Hierarchy</h2>
          <pre className="bg-slate-950 rounded-lg p-4 text-xs text-slate-300 overflow-x-auto">
{`App
├── Layout
│   ├── Header
│   └── Sidebar
├── Dashboard
│   ├── ResumeCard[]
│   └── CreateResumeButton
└── ResumeEditor
    ├── TemplatePicker
    ├── FormSections
    │   ├── PersonalInfo
    │   ├── Experience
    │   ├── Education
    │   └── Skills
    ├── AIAssistant (Chat interface)
    ├── LivePreview
    └── ExportOptions`}
          </pre>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">TypeScript Interfaces</h2>
          <pre className="bg-slate-950 rounded-lg p-4 text-xs text-slate-300 overflow-x-auto">
{`interface Resume {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  content: ResumeContent;
  createdAt: Date;
  updatedAt: Date;
}

interface ResumeContent {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  summary?: string;
}

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  website?: string;
}`}
          </pre>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Form Validation (Zod)</h2>
          <pre className="bg-slate-950 rounded-lg p-4 text-xs text-slate-300 overflow-x-auto">
{`const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone required"),
  location: z.string().min(2, "Location required"),
  linkedIn: z.string().url().optional(),
  website: z.string().url().optional(),
});

const experienceSchema = z.object({
  company: z.string().min(1, "Company required"),
  position: z.string().min(1, "Position required"),
  startDate: z.date(),
  endDate: z.date().optional(),
  current: z.boolean(),
  description: z.string().min(20, "Description too short"),
});`}
          </pre>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">AI Prompt Structure</h2>
          <pre className="bg-slate-950 rounded-lg p-4 text-xs text-slate-300 overflow-x-auto">
{`const generateSummaryPrompt = (data: ResumeData) => \`
  Create a professional resume summary (2-3 sentences) for:
  - Name: \${data.personalInfo.fullName}
  - Role: \${data.targetRole}
  - Experience: \${data.experience.length} years
  - Key skills: \${data.skills.join(", ")}
  
  Make it ATS-friendly, action-oriented, and highlight achievements.
\`;`}
          </pre>
        </section>
      </div>
    </PremiumLayout>
  );
}
