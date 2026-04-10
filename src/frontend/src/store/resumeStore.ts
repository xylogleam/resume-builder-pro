import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AutoSaveStatus, ResumeData, TemplateId } from "../types/resume";
import { DEFAULT_SECTION_ORDER, EMPTY_RESUME_DATA } from "../types/resume";

interface ResumeFormState {
  currentResume: ResumeData;
  currentResumeId: string | null;
  currentResumeTitle: string;
  currentStep: number;
  sectionOrder: string[];
  selectedTemplate: TemplateId;
  isDirty: boolean;
  lastSaved: Date | null;
  autoSaveStatus: AutoSaveStatus;

  setCurrentResume: (data: Partial<ResumeData>) => void;
  setCurrentResumeId: (id: string | null) => void;
  setCurrentResumeTitle: (title: string) => void;
  setCurrentStep: (step: number) => void;
  setSectionOrder: (order: string[]) => void;
  setSelectedTemplate: (template: TemplateId) => void;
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
        isDirty: state.isDirty,
      }),
    },
  ),
);
