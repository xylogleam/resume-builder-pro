import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Plus, Sparkles, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Skill } from "../types/resume";

interface Props {
  skills: Skill[];
  showError?: boolean;
  onChange: (s: Skill[]) => void;
}

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"] as const;

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "text-chart-5",
  Intermediate: "text-chart-2",
  Advanced: "text-accent",
  Expert: "text-primary",
};

const SUGGESTED_SKILLS = [
  "JavaScript",
  "Python",
  "React",
  "Node.js",
  "SQL",
  "Git",
  "MS Office",
  "Communication",
];

export default function FormStep5Skills({
  skills,
  showError,
  onChange,
}: Props) {
  const addItem = () =>
    onChange([...skills, { name: "", level: "Intermediate" }]);

  const addSuggested = (name: string) => {
    if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
    onChange([...skills, { name, level: "Intermediate" }]);
  };

  const removeItem = (i: number) =>
    onChange(skills.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof Skill, val: string) =>
    onChange(skills.map((s, idx) => (idx === i ? { ...s, [field]: val } : s)));

  const existingNames = new Set(skills.map((s) => s.name.toLowerCase()));

  return (
    <div className="flex flex-col gap-4">
      {/* Quick-add suggestions */}
      <Card className="p-4 bg-muted/40 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Quick Add
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_SKILLS.map((name) => {
            const added = existingNames.has(name.toLowerCase());
            return (
              <button
                key={name}
                type="button"
                onClick={() => addSuggested(name)}
                disabled={added}
                data-ocid={`skill-suggest-${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className={[
                  "px-3 py-1 rounded-full text-xs border transition-smooth",
                  added
                    ? "bg-accent/15 border-accent/30 text-accent cursor-default"
                    : "border-border bg-card hover:border-accent hover:text-accent",
                ].join(" ")}
              >
                {added ? "✓ " : "+ "}
                {name}
              </button>
            );
          })}
        </div>
      </Card>

      {showError && skills.length === 0 && (
        <div className="flex items-center gap-2 text-destructive text-sm px-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Please add at least one skill before continuing.
        </div>
      )}

      {skills.length === 0 && !showError && (
        <Card className="p-8 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <span className="text-3xl">🛠️</span>
          <p className="text-sm font-medium text-muted-foreground">
            No skills added yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            Use quick add above or type your own
          </p>
        </Card>
      )}

      <AnimatePresence>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skills.map((skill, i) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: stable index is safe here - no reorder
              key={`skill-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <Card className="p-4 shadow-card flex items-center gap-3">
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Skill
                    </Label>
                    <Input
                      placeholder="e.g. JavaScript"
                      value={skill.name}
                      onChange={(e) => updateItem(i, "name", e.target.value)}
                      data-ocid={`skill-${i}-name`}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Proficiency
                    </Label>
                    <select
                      value={skill.level}
                      onChange={(e) => updateItem(i, "level", e.target.value)}
                      className={[
                        "h-8 w-full rounded-md border border-input bg-background px-2 text-xs font-medium transition-smooth focus:outline-none focus:ring-2 focus:ring-ring",
                        LEVEL_COLORS[skill.level] ?? "text-foreground",
                      ].join(" ")}
                      data-ocid={`skill-${i}-level`}
                    >
                      {LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(i)}
                  className="text-destructive shrink-0 hover:bg-destructive/10"
                  aria-label={`Remove skill ${skill.name || i + 1}`}
                  data-ocid={`skill-${i}-remove`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      <Button
        type="button"
        variant="outline"
        onClick={addItem}
        className="gap-2 transition-smooth border-dashed"
        data-ocid="add-skill-btn"
      >
        <Plus className="w-4 h-4" /> Add Custom Skill
      </Button>
    </div>
  );
}
