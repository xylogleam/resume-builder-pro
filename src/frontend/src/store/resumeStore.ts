import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AutoSaveStatus, ResumeData, TemplateId } from "../types/resume";
import { DEFAULT_SECTION_ORDER, EMPTY_RESUME_DATA } from "../types/resume";

export type FontSizeOption = "small" | "normal" | "medium" | "large" | "xlarge";
export type FontStyleOption =
  | "default"
  | "classic"
  | "modern"
  | "elegant"
  | "professional"
  | "tech"
  | "clean"
  | "academic";
export type LineSpacingOption = "compact" | "normal" | "relaxed" | "spacious";

export const FONT_SIZE_MAP: Record<FontSizeOption, number> = {
  small: 10,
  normal: 11,
  medium: 12,
  large: 13,
  xlarge: 14,
};

export const FONT_STYLE_MAP: Record<FontStyleOption, string> = {
  default: "Arial",
  classic: "Times New Roman",
  modern: "Calibri",
  elegant: "Georgia",
  professional: "Helvetica",
  tech: "Courier New",
  clean: "Trebuchet MS",
  academic: "Palatino",
};

export const LINE_SPACING_MAP: Record<LineSpacingOption, number> = {
  compact: 1.0,
  normal: 1.2,
  relaxed: 1.4,
  spacious: 1.6,
};

interface ResumeFormState {
  currentResume: ResumeData;
  currentResumeId: string | null;
  currentResumeTitle: string;
  currentStep: number;
  sectionOrder: string[];
  selectedTemplate: TemplateId;
  fontSize: FontSizeOption;
  fontStyle: FontStyleOption;
  lineSpacing: LineSpacingOption;
  isDirty: boolean;
  lastSaved: Date | null;
  autoSaveStatus: AutoSaveStatus;

  setCurrentResume: (data: Partial<ResumeData>) => void;
  setCurrentResumeId: (id: string | null) => void;
  setCurrentResumeTitle: (title: string) => void;
  setCurrentStep: (step: number) => void;
  setSectionOrder: (order: string[]) => void;
  setSelectedTemplate: (template: TemplateId) => void;
  setFontSize: (size: FontSizeOption) => void;
  setFontStyle: (style: FontStyleOption) => void;
  setLineSpacing: (spacing: LineSpacingOption) => void;
  setIsDirty: (dirty: boolean) => void;
  setLastSaved: (date: Date | null) => void;
  setAutoSaveStatus: (status: AutoSaveStatus) => void;
  resetForm: () => void;
}

export const useResumeStore = create<ResumeFormState>()(
  persist(
    (set) => ({
      currentResume: EMPTY_RESUME_DATA,
      currentResumeId: null,
      currentResumeTitle: "My Resume",
      currentStep: 0,
      sectionOrder: DEFAULT_SECTION_ORDER,
      selectedTemplate: "classic",
      fontSize: "normal",
      fontStyle: "default",
      lineSpacing: "normal",
      isDirty: false,
      lastSaved: null,
      autoSaveStatus: "idle",

      setCurrentResume: (data) =>
        set((state) => ({
          currentResume: { ...state.currentResume, ...data },
          isDirty: true,
          autoSaveStatus: "idle",
        })),

      setCurrentResumeId: (id) => set({ currentResumeId: id }),
      setCurrentResumeTitle: (title) =>
        set({ currentResumeTitle: title, isDirty: true }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setSectionOrder: (order) => set({ sectionOrder: order, isDirty: true }),
      setSelectedTemplate: (template) =>
        set({ selectedTemplate: template, isDirty: true }),
      setFontSize: (size) => set({ fontSize: size, isDirty: true }),
      setFontStyle: (style) => set({ fontStyle: style, isDirty: true }),
      setLineSpacing: (spacing) => set({ lineSpacing: spacing, isDirty: true }),
      setIsDirty: (dirty) => set({ isDirty: dirty }),
      setLastSaved: (date) => set({ lastSaved: date }),
      setAutoSaveStatus: (status) => set({ autoSaveStatus: status }),

      resetForm: () =>
        set({
          currentResume: EMPTY_RESUME_DATA,
          currentResumeId: null,
          currentResumeTitle: "My Resume",
          currentStep: 0,
          sectionOrder: DEFAULT_SECTION_ORDER,
          selectedTemplate: "classic",
          fontSize: "normal",
          fontStyle: "default",
          lineSpacing: "normal",
          isDirty: false,
          lastSaved: null,
          autoSaveStatus: "idle",
        }),
    }),
    {
      name: "resume-builder-form",
      partialize: (state) => ({
        currentResume: state.currentResume,
        currentResumeId: state.currentResumeId,
        currentResumeTitle: state.currentResumeTitle,
        currentStep: state.currentStep,
        sectionOrder: state.sectionOrder,
        selectedTemplate: state.selectedTemplate,
        fontSize: state.fontSize,
        fontStyle: state.fontStyle,
        lineSpacing: state.lineSpacing,
        isDirty: state.isDirty,
      }),
    },
  ),
);
