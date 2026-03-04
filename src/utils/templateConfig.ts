import { TemplateType } from "@/context/ResumeContext";

export interface TemplateStyles {
  container: string;
  header: string;
  sectionTitle: string;
  entry: string;
  skillBadge: string;
}

/**
 * Template styling configurations
 * All templates maintain clean black/white resume style
 */
export const TEMPLATE_STYLES: Record<TemplateType, TemplateStyles> = {
  classic: {
    container: "font-serif text-neutral-900 text-sm leading-relaxed",
    header: "mb-5 pb-4 border-b-2 border-neutral-300",
    sectionTitle: "text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3",
    entry: "mb-4",
    skillBadge: "px-2 py-0.5 bg-neutral-100 text-neutral-700 text-xs rounded border border-neutral-200",
  },
  modern: {
    container: "font-sans text-neutral-900 text-sm leading-relaxed",
    header: "mb-6 pb-5 border-b border-neutral-400",
    sectionTitle: "text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 border-l-4 border-neutral-800 pl-2",
    entry: "mb-5",
    skillBadge: "px-2.5 py-1 bg-neutral-800 text-white text-xs rounded",
  },
  minimal: {
    container: "font-sans text-neutral-900 text-sm leading-relaxed",
    header: "mb-6 pb-4",
    sectionTitle: "text-xs font-semibold text-neutral-900 mb-3",
    entry: "mb-4",
    skillBadge: "text-xs text-neutral-700",
  },
};
