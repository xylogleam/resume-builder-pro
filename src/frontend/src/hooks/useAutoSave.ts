import { useCallback, useEffect, useRef } from "react";
import { useResumeStore } from "../store/resumeStore";
import { useResumeBackend } from "./useResumeBackend";

const AUTO_SAVE_INTERVAL = 30_000;

export function useAutoSave() {
  const {
    currentResume,
    currentResumeId,
    currentResumeTitle,
    selectedTemplate,
    sectionOrder,
    isDirty,
    autoSaveStatus,
    setAutoSaveStatus,
    setLastSaved,
    setIsDirty,
    setCurrentResumeId,
  } = useResumeStore();

  const { createResume, updateResume } = useResumeBackend();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const saveNow = useCallback(async () => {
    if (!isDirty || autoSaveStatus === "saving") return;
    setAutoSaveStatus("saving");
    try {
      const resumeWithOrder = {
        ...currentResume,
        sectionOrder,
      };
      if (currentResumeId) {
        await updateResume(
          currentResumeId,
          currentResumeTitle,
          selectedTemplate,
          resumeWithOrder,
        );
      } else {
        const id = await createResume(
          currentResumeTitle,
          selectedTemplate,
          resumeWithOrder,
        );
        if (id) setCurrentResumeId(id);
      }
      setLastSaved(new Date());
      setIsDirty(false);
      setAutoSaveStatus("saved");
    } catch {
      setAutoSaveStatus("error");
    }
  }, [
    isDirty,
    autoSaveStatus,
    currentResume,
    currentResumeId,
    currentResumeTitle,
    selectedTemplate,
    sectionOrder,
    createResume,
    updateResume,
    setAutoSaveStatus,
    setLastSaved,
    setIsDirty,
    setCurrentResumeId,
  ]);

  // Periodic auto-save
  useEffect(() => {
    if (!isDirty) return;
    timerRef.current = setTimeout(() => {
      saveNow();
    }, AUTO_SAVE_INTERVAL);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isDirty, saveNow]);

  return { saveNow, autoSaveStatus };
}
