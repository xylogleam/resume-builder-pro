import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, FileText, Plus, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { SavedResumeCard } from "../components/SavedResumeCard";
import { useResumeBackend } from "../hooks/useResumeBackend";
import { useResumeStore } from "../store/resumeStore";
import type { ResumeData, TemplateId } from "../types/resume";

interface StoredResume {
  id: string;
  title: string;
  template: string;
  data: ResumeData;
  lastModified: number;
}

export default function SavedPage() {
  const [resumes, setResumes] = useState<StoredResume[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { listResumes, deleteResume, getResume } = useResumeBackend();
  const navigate = useNavigate();
  const {
    setCurrentResumeId,
    setCurrentResume,
    setCurrentResumeTitle,
    setSelectedTemplate,
    setCurrentStep,
  } = useResumeStore();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listResumes();
      setResumes(list);
    } catch {
      setError("Failed to load saved resumes. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [listResumes]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (id: string) => {
    await deleteResume(id);
    toast.success("Resume deleted");
    setResumes((prev) => prev.filter((r) => r.id !== id));
  };

  const handleEdit = async (id: string) => {
    const resume = await getResume(id);
    if (!resume) {
      toast.error("Resume not found");
      return;
    }
    setCurrentResumeId(resume.id);
    setCurrentResume(resume.data);
    setCurrentResumeTitle(resume.title);
    setSelectedTemplate(resume.template as TemplateId);
    setCurrentStep(0);
    navigate({ to: "/create" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page header */}
      <section className="bg-muted/30 border-b border-border py-8 sm:py-10">
        <div className="container mx-auto px-4 flex items-start sm:items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Saved Resumes
            </h1>
            <p className="mt-1 text-muted-foreground text-sm">
              Manage, preview, and download your saved resumes.
            </p>
          </div>
          <Link to="/create">
            <Button
              type="button"
              className="gap-2 transition-smooth shadow-hover touch-manipulation"
              data-ocid="saved-create-new-btn"
            >
              <Plus className="w-4 h-4" /> Create New
            </Button>
          </Link>
        </div>
      </section>

      <section className="bg-background py-10 flex-1">
        <div className="container mx-auto px-4">
          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div
                  key={`skel-${n}`}
                  className="p-5 rounded-xl border border-border shadow-card space-y-3"
                >
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <motion.div
              className="flex flex-col items-center gap-4 py-20 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="saved-error-state"
            >
              <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-7 h-7 text-destructive" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Something went wrong
                </h2>
                <p className="text-muted-foreground text-sm mt-1">{error}</p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={load}
                className="gap-2 transition-smooth"
                data-ocid="saved-retry-btn"
              >
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </motion.div>
          )}

          {/* Empty state */}
          {!loading && !error && resumes.length === 0 && (
            <motion.div
              className="text-center py-20 flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="saved-empty-state"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  No saved resumes yet
                </h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Create your first resume and it will appear here.
                </p>
              </div>
              <Link to="/create">
                <Button
                  type="button"
                  className="gap-2 transition-smooth"
                  data-ocid="saved-empty-create-btn"
                >
                  <Plus className="w-4 h-4" /> Create New Resume
                </Button>
              </Link>
            </motion.div>
          )}

          {/* Resume grid */}
          {!loading && !error && resumes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {resumes.map((resume, i) => (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <SavedResumeCard
                    resume={resume}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
