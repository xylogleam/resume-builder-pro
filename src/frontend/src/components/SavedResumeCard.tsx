import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Eye, FileText, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ResumeData } from "../types/resume";
import { SavedResumePreviewModal } from "./SavedResumePreviewModal";

const TEMPLATE_LABELS: Record<string, string> = {
  classic: "Classic Elegant",
  modern: "Modern Minimalist",
  minimal: "Minimal Clean",
};

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface StoredResume {
  id: string;
  title: string;
  template: string;
  data: ResumeData;
  lastModified: number;
}

interface Props {
  resume: StoredResume;
  animDelay?: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SavedResumeCard({ resume, onEdit, onDelete }: Props) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <Card
        className="p-5 shadow-card hover:shadow-hover transition-smooth flex flex-col gap-4"
        data-ocid={`resume-row-${resume.id}`}
      >
        {/* Title row */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-semibold text-foreground truncate text-sm">
              {resume.title}
            </h3>
            <Badge variant="secondary" className="text-xs mt-1">
              {TEMPLATE_LABELS[resume.template] ?? resume.template}
            </Badge>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="w-3 h-3 shrink-0" />
          <span>Modified {formatDate(resume.lastModified)}</span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5 transition-smooth w-full"
            onClick={() => onEdit(resume.id)}
            data-ocid={`edit-resume-${resume.id}`}
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5 transition-smooth"
            onClick={() => setPreviewOpen(true)}
            data-ocid={`preview-resume-${resume.id}`}
          >
            <Eye className="w-3.5 h-3.5" /> Preview
          </Button>

          {/* Delete */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="col-span-2 gap-1.5 transition-smooth text-destructive border-destructive/30 hover:bg-destructive/10"
                data-ocid={`delete-resume-${resume.id}`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Resume?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete "{resume.title}". This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(resume.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Card>

      <SavedResumePreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={resume.title}
        template={resume.template}
        data={resume.data}
      />
    </>
  );
}
