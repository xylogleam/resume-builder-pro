import { useCallback } from "react";
import type { ResumeData, ResumeId } from "../types/resume";

// Local storage key for resumes (backend has empty interface currently)
const STORAGE_KEY = "resume-builder-resumes";

interface StoredResume {
  id: string;
  title: string;
  template: string;
  data: ResumeData;
  createdAt: number;
  lastModified: number;
}

function loadResumes(): StoredResume[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredResume[]) : [];
  } catch {
    return [];
  }
}

function saveResumes(resumes: StoredResume[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

function generateId(): string {
  return `resume-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useResumeBackend() {
  const createResume = useCallback(
    async (
      title: string,
      template: string,
      data: ResumeData,
    ): Promise<ResumeId> => {
      const resumes = loadResumes();
      const newResume: StoredResume = {
        id: generateId(),
        title,
        template,
        data,
        createdAt: Date.now(),
        lastModified: Date.now(),
      };
      resumes.push(newResume);
      saveResumes(resumes);
      return newResume.id;
    },
    [],
  );

  const getResume = useCallback(
    async (id: ResumeId): Promise<StoredResume | null> => {
      const resumes = loadResumes();
      return resumes.find((r) => r.id === id) ?? null;
    },
    [],
  );

  const listResumes = useCallback(async (): Promise<StoredResume[]> => {
    return loadResumes().sort((a, b) => b.lastModified - a.lastModified);
  }, []);

  const updateResume = useCallback(
    async (
      id: ResumeId,
      title: string,
      template: string,
      data: ResumeData,
    ): Promise<void> => {
      const resumes = loadResumes();
      const idx = resumes.findIndex((r) => r.id === id);
      if (idx !== -1) {
        resumes[idx] = {
          ...resumes[idx],
          title,
          template,
          data,
          lastModified: Date.now(),
        };
        saveResumes(resumes);
      }
    },
    [],
  );

  const deleteResume = useCallback(async (id: ResumeId): Promise<void> => {
    const resumes = loadResumes().filter((r) => r.id !== id);
    saveResumes(resumes);
  }, []);

  return { createResume, getResume, listResumes, updateResume, deleteResume };
}
