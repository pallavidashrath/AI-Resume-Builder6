"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

interface StepStatus {
  completed: boolean;
  artifactUploaded: boolean;
}

interface BuildContextType {
  currentStep: number;
  stepStatuses: StepStatus[];
  uploadArtifact: (step: number) => void;
  canAccessStep: (step: number) => boolean;
  lovableLink: string;
  setLovableLink: (link: string) => void;
  githubLink: string;
  setGithubLink: (link: string) => void;
  deployLink: string;
  setDeployLink: (link: string) => void;
}

const BuildContext = createContext<BuildContextType | undefined>(undefined);

const STEPS = [
  { path: "/rb/01-problem", name: "Problem Definition", number: 1 },
  { path: "/rb/02-market", name: "Market Research", number: 2 },
  { path: "/rb/03-architecture", name: "Architecture", number: 3 },
  { path: "/rb/04-hld", name: "High-Level Design", number: 4 },
  { path: "/rb/05-lld", name: "Low-Level Design", number: 5 },
  { path: "/rb/06-build", name: "Build", number: 6 },
  { path: "/rb/07-test", name: "Test", number: 7 },
  { path: "/rb/08-ship", name: "Ship", number: 8 },
];

export function BuildProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [stepStatuses, setStepStatuses] = useState<StepStatus[]>(
    Array(8).fill(null).map(() => ({ completed: false, artifactUploaded: false }))
  );
  const [lovableLink, setLovableLink] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [deployLink, setDeployLink] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const stepIndex = STEPS.findIndex(s => s.path === pathname);
    if (stepIndex !== -1) {
      setCurrentStep(stepIndex + 1);
    }
  }, [pathname]);

  const uploadArtifact = (step: number) => {
    setStepStatuses(prev => {
      const newStatuses = [...prev];
      newStatuses[step - 1] = { ...newStatuses[step - 1], artifactUploaded: true };
      return newStatuses;
    });
  };

  const canAccessStep = (step: number) => {
    if (step === 1) return true;
    return stepStatuses[step - 2]?.artifactUploaded === true;
  };

  return (
    <BuildContext.Provider
      value={{
        currentStep,
        stepStatuses,
        uploadArtifact,
        canAccessStep,
        lovableLink,
        setLovableLink,
        githubLink,
        setGithubLink,
        deployLink,
        setDeployLink,
      }}
    >
      {children}
    </BuildContext.Provider>
  );
}

export function useBuild() {
  const context = useContext(BuildContext);
  if (!context) {
    throw new Error("useBuild must be used within BuildProvider");
  }
  return context;
}

export function useStepGuard(stepNumber: number) {
  const { canAccessStep } = useBuild();
  const router = useRouter();
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    if (!canAccessStep(stepNumber)) {
      router.push("/rb/01-problem");
    } else {
      setIsAllowed(true);
    }
  }, [stepNumber, canAccessStep, router]);

  return isAllowed;
}

function TopBar() {
  const { currentStep, stepStatuses } = useBuild();
  const currentArtifactUploaded = stepStatuses[currentStep - 1]?.artifactUploaded;

  return (
    <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <span className="text-white font-semibold text-lg">AI Resume Builder</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-slate-400 text-sm">Project 3 — Step {currentStep} of 8</span>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            currentArtifactUploaded
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
          }`}
        >
          {currentArtifactUploaded ? "Ready" : "In Progress"}
        </span>
      </div>
    </header>
  );
}

function ContextHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4">
      <h1 className="text-xl font-semibold text-white">{title}</h1>
      {description && <p className="text-slate-400 text-sm mt-1">{description}</p>}
    </div>
  );
}

function RouteRail() {
  const { currentStep, canAccessStep, stepStatuses } = useBuild();
  const router = useRouter();

  return (
    <nav className="w-16 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-4 gap-2">
      {STEPS.map((step, index) => {
        const stepNum = index + 1;
        const isActive = currentStep === stepNum;
        const isAccessible = canAccessStep(stepNum);
        const isCompleted = stepStatuses[stepNum - 1]?.artifactUploaded;
        const isLocked = !isAccessible && !isCompleted;

        return (
          <button
            key={step.path}
            onClick={() => {
              if (isAccessible || isCompleted || stepNum <= currentStep) {
                router.push(step.path);
              }
            }}
            disabled={isLocked}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
              isActive
                ? "bg-blue-600 text-white"
                : isCompleted
                ? "bg-green-600 text-white"
                : isAccessible
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                : "bg-slate-800/50 text-slate-600 cursor-not-allowed"
            }`}
            title={step.name}
          >
            {isCompleted ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              stepNum
            )}
          </button>
        );
      })}
    </nav>
  );
}

function BuildPanel({ stepNumber, promptText }: { stepNumber: number; promptText: string }) {
  const { uploadArtifact, stepStatuses } = useBuild();
  const [copied, setCopied] = useState(false);
  const artifactUploaded = stepStatuses[stepNumber - 1]?.artifactUploaded;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUploadArtifact = () => {
    uploadArtifact(stepNumber);
  };

  return (
    <div className="w-full h-full bg-slate-900 border-l border-slate-800 flex flex-col">
      <div className="px-4 py-3 border-b border-slate-800">
        <h3 className="text-sm font-medium text-white">Build Panel</h3>
      </div>
      <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
        <div>
          <label className="text-xs text-slate-400 mb-2 block">Copy This Into Lovable</label>
          <textarea
            readOnly
            value={promptText}
            className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg p-3 text-xs text-slate-300 resize-none focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleCopy}
          className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors text-center"
        >
          Build in Lovable
        </a>
        <div className="border-t border-slate-800 pt-4">
          <label className="text-xs text-slate-400 mb-2 block">Artifact Status</label>
          <div className="flex gap-2">
            <button
              onClick={handleUploadArtifact}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
                artifactUploaded
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              }`}
            >
              It Worked
            </button>
            <button className="flex-1 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-medium transition-colors">
              Error
            </button>
          </div>
          <button className="w-full mt-2 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Add Screenshot
          </button>
        </div>
      </div>
    </div>
  );
}

function ProofFooter() {
  const { currentStep, stepStatuses } = useBuild();
  const router = useRouter();
  const artifactUploaded = stepStatuses[currentStep - 1]?.artifactUploaded;
  const isLastStep = currentStep === 8;

  const handleNext = () => {
    if (artifactUploaded && currentStep < 8) {
      router.push(STEPS[currentStep].path);
    } else if (isLastStep && artifactUploaded) {
      router.push("/rb/proof");
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      router.push(STEPS[currentStep - 2].path);
    }
  };

  return (
    <footer className="h-14 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-6">
      <button
        onClick={handlePrevious}
        disabled={currentStep === 1}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          currentStep === 1
            ? "bg-slate-800 text-slate-600 cursor-not-allowed"
            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
        }`}
      >
        Previous
      </button>
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push("/rb/proof")}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors"
        >
          View Proof
        </button>
        <button
          onClick={handleNext}
          disabled={!artifactUploaded}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            artifactUploaded
              ? "bg-blue-600 text-white hover:bg-blue-500"
              : "bg-slate-800 text-slate-600 cursor-not-allowed"
          }`}
        >
          {isLastStep ? "Finish" : "Next"}
        </button>
      </div>
    </footer>
  );
}

interface PremiumLayoutProps {
  children: React.ReactNode;
  stepNumber: number;
  title: string;
  description?: string;
  promptText: string;
}

export function PremiumLayout({
  children,
  stepNumber,
  title,
  description,
  promptText,
}: PremiumLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-slate-950">
      <TopBar />
      <ContextHeader title={title} description={description} />
      <div className="flex-1 flex overflow-hidden">
        <RouteRail />
        <main className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-auto p-6">{children}</div>
          <div className="w-80">
            <BuildPanel stepNumber={stepNumber} promptText={promptText} />
          </div>
        </main>
      </div>
      <ProofFooter />
    </div>
  );
}
