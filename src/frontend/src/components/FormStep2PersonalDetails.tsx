import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import type { PersonalDetails } from "../types/resume";

interface Props {
  details: PersonalDetails;
  errors: Partial<Record<keyof PersonalDetails, string>>;
  onChange: (d: PersonalDetails) => void;
}

const FIELDS: {
  key: keyof PersonalDetails;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  span?: boolean;
}[] = [
  {
    key: "name",
    label: "Full Name",
    placeholder: "Muhammad Ali Khan",
    required: true,
  },
  {
    key: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "+92 300 1234567",
    required: true,
  },
  {
    key: "email",
    label: "Email Address",
    type: "email",
    placeholder: "ali@example.com",
    required: true,
    span: false,
  },
  { key: "cnic", label: "CNIC", placeholder: "12345-6789012-3" },
  { key: "dob", label: "Date of Birth", type: "date", placeholder: "" },
  { key: "fatherName", label: "Father's Name", placeholder: "Muhammad Khan" },
  { key: "religion", label: "Religion", placeholder: "Islam" },
  { key: "nationality", label: "Nationality", placeholder: "Pakistani" },
];

export default function FormStep2PersonalDetails({
  details,
  errors,
  onChange,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 shadow-card">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FIELDS.map(({ key, label, type, placeholder, required }) => {
            const hasError = !!errors[key];
            return (
              <div key={key} className="flex flex-col gap-1.5">
                <Label className="font-medium text-sm">
                  {label}
                  {required && (
                    <span className="text-destructive ml-0.5">*</span>
                  )}
                </Label>
                <Input
                  type={type ?? "text"}
                  placeholder={placeholder}
                  value={details[key]}
                  onChange={(e) =>
                    onChange({ ...details, [key]: e.target.value })
                  }
                  data-ocid={`personal-${key}`}
                  className={
                    hasError
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  aria-invalid={hasError}
                  aria-describedby={hasError ? `error-${key}` : undefined}
                />
                {hasError && (
                  <p
                    id={`error-${key}`}
                    className="text-xs text-destructive flex items-center gap-1"
                  >
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors[key]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground mt-4">
          Fields marked with <span className="text-destructive">*</span> are
          required.
        </p>
      </Card>
    </motion.div>
  );
}
