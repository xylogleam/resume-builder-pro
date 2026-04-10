import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FolderOpen, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "../types/resume";

interface Props {
  projects: Project[];
  onChange: (p: Project[]) => void;
}

export default function FormStep6Projects({ projects, onChange }: Props) {
  const addItem = () =>
    onChange([
      ...projects,
      { name: "", description: "", technologies: "", link: "" },
    ]);

  const removeItem = (i: number) =>
    onChange(projects.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof Project, val: string) =>
    onChange(
      projects.map((p, idx) => (idx === i ? { ...p, [field]: val } : p)),
    );

  return (
    <div className="flex flex-col gap-4">
      {projects.length === 0 && (
        <Card className="p-10 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <FolderOpen className="w-10 h-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            No projects added yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            This section is optional — add notable personal or professional
            projects
          </p>
        </Card>
      )}

      <AnimatePresence>
        {projects.map((proj, i) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: stable index - no reorder
            key={`proj-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-5 shadow-card">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-xs font-bold text-secondary-foreground">
                      {i + 1}
                    </span>
                  </div>
                  <span className="font-display font-semibold text-sm text-foreground">
                    {proj.name || `Project ${i + 1}`}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(i)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  aria-label={`Remove project ${i + 1}`}
                  data-ocid={`proj-${i}-remove`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Project Name</Label>
                    <Input
                      placeholder="Portfolio Website"
                      value={proj.name}
                      onChange={(e) => updateItem(i, "name", e.target.value)}
                      data-ocid={`proj-${i}-name`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Technologies Used</Label>
                    <Input
                      placeholder="React, TypeScript, Tailwind"
                      value={proj.technologies}
                      onChange={(e) =>
                        updateItem(i, "technologies", e.target.value)
                      }
                      data-ocid={`proj-${i}-tech`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm">Project Link (optional)</Label>
                  <Input
                    placeholder="https://github.com/username/project"
                    value={proj.link}
                    onChange={(e) => updateItem(i, "link", e.target.value)}
                    data-ocid={`proj-${i}-link`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm">Description</Label>
                  <Textarea
                    rows={2}
                    placeholder="Brief description of what the project does and your role…"
                    value={proj.description}
                    onChange={(e) =>
                      updateItem(i, "description", e.target.value)
                    }
                    data-ocid={`proj-${i}-desc`}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button
        type="button"
        variant="outline"
        onClick={addItem}
        className="gap-2 transition-smooth border-dashed"
        data-ocid="add-project-btn"
      >
        <Plus className="w-4 h-4" /> Add Project
      </Button>
    </div>
  );
}
