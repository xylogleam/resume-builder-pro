import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, GraduationCap, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Qualification } from "../types/resume";

interface Props {
  qualifications: Qualification[];
  showError?: boolean;
  onChange: (q: Qualification[]) => void;
}

const QUAL_FIELDS: {
  key: keyof Qualification;
  label: string;
  placeholder: string;
}[] = [
  {
    key: "degree",
    label: "Degree / Certificate",
    placeholder: "B.Sc Computer Science",
  },
  {
    key: "institution",
    label: "Institution",
    placeholder: "University of Punjab",
  },
  { key: "year", label: "Year", placeholder: "2022" },
  { key: "grade", label: "Grade / GPA", placeholder: "3.5 GPA or A+" },
];

export default function FormStep3Qualifications({
  qualifications,
  showError,
  onChange,
}: Props) {
  const addItem = () =>
    onChange([
      ...qualifications,
      { degree: "", institution: "", year: "", grade: "" },
    ]);

  const removeItem = (i: number) =>
    onChange(qualifications.filter((_, idx) => idx !== i));

  const updateItem = (i: number, field: keyof Qualification, val: string) =>
    onChange(
      qualifications.map((q, idx) => (idx === i ? { ...q, [field]: val } : q)),
    );

  return (
    <div className="flex flex-col gap-4">
      {qualifications.length === 0 && (
        <Card className="p-10 flex flex-col items-center gap-3 text-center shadow-card border-dashed">
          <GraduationCap className="w-10 h-10 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            No qualifications added yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            Add your degrees, certificates, and diplomas
          </p>
        </Card>
      )}

      {showError && qualifications.length === 0 && (
        <div className="flex items-center gap-2 text-destructive text-sm px-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Please add at least one qualification before continuing.
        </div>
      )}

      <AnimatePresence>
        {qualifications.map((q, i) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: stable index is safe here - no reorder
            key={`qual-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-5 shadow-card">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                  </div>
                  <span className="font-display font-semibold text-sm text-foreground">
                    {q.degree || `Qualification ${i + 1}`}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(i)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  aria-label={`Remove qualification ${i + 1}`}
                  data-ocid={`qual-${i}-remove`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUAL_FIELDS.map(({ key, label, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <Label className="text-sm">{label}</Label>
                    <Input
                      placeholder={placeholder}
                      value={q[key]}
                      onChange={(e) => updateItem(i, key, e.target.value)}
                      data-ocid={`qual-${i}-${key}`}
                    />
                  </div>
                ))}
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
        data-ocid="add-qualification-btn"
      >
        <Plus className="w-4 h-4" /> Add Qualification
      </Button>
    </div>
  );
}
