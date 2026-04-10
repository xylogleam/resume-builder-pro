import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Reference } from "../types/resume";

interface Props {
  references: Reference[];
  onChange: (refs: Reference[]) => void;
}

const EMPTY_REF: Reference = {
  name: "",
  position: "",
  company: "",
  phone: "",
  email: "",
};

export default function FormStepReferences({ references, onChange }: Props) {
  const addItem = () => onChange([...references, { ...EMPTY_REF }]);

  const removeItem = (i: number) =>
    onChange(references.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof Reference, val: string) =>
    onChange(
      references.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)),
    );

  return (
    <div className="flex flex-col gap-4">
      {/* Info card */}
      <Card className="p-4 bg-muted/40 shadow-card">
        <div className="flex items-start gap-3">
          <Users className="w-4 h-4 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-foreground mb-1">
              Professional References
            </p>
            <p className="text-xs text-muted-foreground">
              Add 2–3 people who can vouch for your skills and character —
              teachers, managers, or colleagues. Always ask permission before
              listing someone as a reference.
            </p>
          </div>
        </div>
      </Card>

      {/* Empty state */}
      {references.length === 0 && (
        <Card className="p-10 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <Users className="w-10 h-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            No references added yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            This section is optional — skip if you prefer "References available
            upon request"
          </p>
        </Card>
      )}

      {/* Reference cards */}
      <AnimatePresence>
        {references.map((ref, i) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: stable index - no reorder
            key={`ref-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-5 shadow-card">
              {/* Card header */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-secondary-foreground">
                      {i + 1}
                    </span>
                  </div>
                  <span className="font-display font-semibold text-sm text-foreground truncate">
                    {ref.name || `Reference ${i + 1}`}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(i)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                  aria-label={`Remove reference ${i + 1}`}
                  data-ocid={`ref-${i}-remove`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                {/* Row 1: Name + Position */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Full Name *</Label>
                    <Input
                      placeholder="Dr. Ahmed Khan"
                      value={ref.name}
                      onChange={(e) => updateItem(i, "name", e.target.value)}
                      data-ocid={`ref-${i}-name`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Position / Title</Label>
                    <Input
                      placeholder="Professor / Manager"
                      value={ref.position}
                      onChange={(e) =>
                        updateItem(i, "position", e.target.value)
                      }
                      data-ocid={`ref-${i}-position`}
                    />
                  </div>
                </div>

                {/* Row 2: Company / Organisation */}
                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm">Company / Organisation</Label>
                  <Input
                    placeholder="University of Punjab / ABC Company"
                    value={ref.company}
                    onChange={(e) => updateItem(i, "company", e.target.value)}
                    data-ocid={`ref-${i}-company`}
                  />
                </div>

                {/* Row 3: Phone + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Phone</Label>
                    <Input
                      placeholder="+92 300 1234567"
                      value={ref.phone}
                      onChange={(e) => updateItem(i, "phone", e.target.value)}
                      data-ocid={`ref-${i}-phone`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm">Email</Label>
                    <Input
                      type="email"
                      placeholder="reference@example.com"
                      value={ref.email}
                      onChange={(e) => updateItem(i, "email", e.target.value)}
                      data-ocid={`ref-${i}-email`}
                    />
                  </div>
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
        data-ocid="add-reference-btn"
      >
        <Plus className="w-4 h-4" /> Add Reference
      </Button>
    </div>
  );
}
