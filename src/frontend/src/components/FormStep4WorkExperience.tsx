import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { WorkExperience } from "../types/resume";

interface Props {
  experiences: WorkExperience[];
  onChange: (w: WorkExperience[]) => void;
}

export default function FormStep4WorkExperience({
  experiences,
  onChange,
}: Props) {
  const addItem = () =>
    onChange([
      ...experiences,
      { title: "", company: "", startDate: "", endDate: "", description: "" },
    ]);

  const removeItem = (i: number) =>
    onChange(experiences.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof WorkExperience, val: string) =>
    onChange(
      experiences.map((e, idx) => (idx === i ? { ...e, [field]: val } : e)),
    );

  return (
    <div className="flex flex-col gap-4">
      {experiences.length === 0 && (
        <Card className="p-10 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <Briefcase className="w-10 h-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            No work experience added
          </p>
          <p className="text-xs text-muted-foreground/70">
            This section is optional — skip if you're a fresher
          </p>
        </Card>
      )}

      <AnimatePresence>
        {experiences.map((exp, i) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: stable index is safe here - no reorder
            key={`exp-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-5 shadow-card">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">
                      {i + 1}
                    </span>
                  </div>
                  <span className="font-display font-semibold text-sm text-foreground">
                    {exp.title || exp.company
                      ? `${exp.title}${exp.title && exp.company ? " @ " : ""}${exp.company}`
                      : `Experience ${i + 1}`}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(i)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  aria-label={`Remove experience ${i + 1}`}
                  data-ocid={`exp-${i}-remove`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Job Title</Label>
                    <Input
                      placeholder="Software Engineer"
                      value={exp.title}
                      onChange={(e) => updateItem(i, "title", e.target.value)}
                      data-ocid={`exp-${i}-title`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Company / Organization</Label>
                    <Input
                      placeholder="Tech Corp Ltd."
                      value={exp.company}
                      onChange={(e) => updateItem(i, "company", e.target.value)}
                      data-ocid={`exp-${i}-company`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Start Date</Label>
                    <Input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) =>
                        updateItem(i, "startDate", e.target.value)
                      }
                      data-ocid={`exp-${i}-start`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">End Date</Label>
                    <Input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateItem(i, "endDate", e.target.value)}
                      placeholder="Leave blank if current"
                      data-ocid={`exp-${i}-end`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm">
                    Key Achievements / Responsibilities
                  </Label>
                  <Textarea
                    rows={3}
                    placeholder={
                      "• Led development of core features\n• Improved performance by 40%\n• Collaborated with cross-functional teams"
                    }
                    value={exp.description}
                    onChange={(e) =>
                      updateItem(i, "description", e.target.value)
                    }
                    data-ocid={`exp-${i}-desc`}
                  />
                  <p className="text-xs text-muted-foreground">
                    Tip: Use bullet points starting with • for better formatting
                  </p>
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
        data-ocid="add-experience-btn"
      >
        <Plus className="w-4 h-4" /> Add Work Experience
      </Button>
    </div>
  );
}
