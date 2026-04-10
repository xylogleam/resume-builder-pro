import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Language } from "../types/resume";

interface Props {
  languages: Language[];
  onChange: (langs: Language[]) => void;
}

const PROFICIENCY_LEVELS = [
  "Beginner",
  "Elementary",
  "Intermediate",
  "Upper Intermediate",
  "Advanced",
  "Fluent",
  "Native",
] as const;

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "#94a3b8",
  Elementary: "#64748b",
  Intermediate: "#3b82f6",
  "Upper Intermediate": "#6366f1",
  Advanced: "#8b5cf6",
  Fluent: "#10b981",
  Native: "#059669",
};

const SUGGESTED_LANGUAGES = [
  "English",
  "Urdu",
  "Arabic",
  "French",
  "Chinese",
  "Spanish",
  "German",
];

export default function FormStep7Languages({ languages, onChange }: Props) {
  const addItem = () =>
    onChange([...languages, { name: "", level: "Intermediate" }]);

  const addSuggested = (name: string) => {
    if (languages.some((l) => l.name.toLowerCase() === name.toLowerCase()))
      return;
    onChange([...languages, { name, level: "Intermediate" }]);
  };

  const removeItem = (i: number) =>
    onChange(languages.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof Language, val: string) =>
    onChange(
      languages.map((l, idx) => (idx === i ? { ...l, [field]: val } : l)),
    );

  const existingNames = new Set(languages.map((l) => l.name.toLowerCase()));

  return (
    <div className="flex flex-col gap-4">
      {/* Quick-add suggestions */}
      <Card className="p-4 bg-muted/40 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Globe className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Quick Add
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_LANGUAGES.map((name) => {
            const added = existingNames.has(name.toLowerCase());
            return (
              <button
                key={name}
                type="button"
                onClick={() => addSuggested(name)}
                disabled={added}
                data-ocid={`lang-suggest-${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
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

      {languages.length === 0 && (
        <Card className="p-10 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <Globe className="w-10 h-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            No languages added yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            This section is optional — add languages you speak
          </p>
        </Card>
      )}

      <AnimatePresence>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {languages.map((lang, i) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: stable index - no reorder
              key={`lang-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <Card className="p-4 shadow-card flex items-center gap-3">
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Language
                    </Label>
                    <Input
                      placeholder="e.g. English"
                      value={lang.name}
                      onChange={(e) => updateItem(i, "name", e.target.value)}
                      data-ocid={`lang-${i}-name`}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Proficiency
                    </Label>
                    <select
                      value={lang.level}
                      onChange={(e) => updateItem(i, "level", e.target.value)}
                      className="h-8 w-full rounded-md border border-input bg-background px-2 text-xs font-medium transition-smooth focus:outline-none focus:ring-2 focus:ring-ring"
                      style={{
                        color: LEVEL_COLORS[lang.level] ?? "inherit",
                      }}
                      data-ocid={`lang-${i}-level`}
                    >
                      {PROFICIENCY_LEVELS.map((l) => (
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
                  aria-label={`Remove language ${lang.name || i + 1}`}
                  data-ocid={`lang-${i}-remove`}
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
        data-ocid="add-language-btn"
      >
        <Plus className="w-4 h-4" /> Add Language
      </Button>
    </div>
  );
}
