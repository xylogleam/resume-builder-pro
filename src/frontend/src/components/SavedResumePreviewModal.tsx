import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ResumeData, TemplateId } from "../types/resume";
import TemplateClassic from "./TemplateClassic";
import { templateRegistry } from "./templateRegistry";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  template: string;
  data: ResumeData;
}

export function SavedResumePreviewModal({
  open,
  onClose,
  title,
  template,
  data,
}: Props) {
  const TemplateComponent =
    templateRegistry[template as TemplateId] ?? TemplateClassic;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-3xl w-full p-0 overflow-hidden"
        data-ocid="preview-modal"
      >
        <DialogHeader className="px-6 pt-5 pb-3 border-b border-border bg-card">
          <DialogTitle className="font-display text-lg font-semibold text-foreground truncate">
            Preview — {title}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh]">
          <div className="bg-muted/20 p-4">
            <div
              id="modal-resume-preview"
              className="bg-white rounded shadow-elevated overflow-hidden"
            >
              <div className="w-full origin-top">
                <TemplateComponent data={data} isPrint={false} />
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="px-6 py-4 border-t border-border bg-card flex items-center justify-end">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={onClose}
            data-ocid="preview-modal-close"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
