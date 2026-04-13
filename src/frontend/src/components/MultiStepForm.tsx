import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, ChevronLeft, ChevronRight, Save } from "lucide-react";
import { motion } from "motion/react";

export interface StepConfig {
  label: string;
  shortLabel?: string;
}

interface Props {
  steps: StepConfig[];
  currentStep: number;
  onStepClick: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSave: () => void;
  onFinish: () => void;
  isSaving: boolean;
  saveStatus: "idle" | "saving" | "saved" | "error";
  lastSaved: Date | null;
  isLastStep: boolean;
  children: React.ReactNode;
}

export default function MultiStepForm({
  steps,
  currentStep,
  onStepClick,
  onPrev,
  onNext,
  onSave,
  onFinish,
  isSaving,
  saveStatus,
  lastSaved,
  isLastStep,
  children,
}: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Step progress bar — sticky */}
      <div className="border-b border-border bg-card sticky top-16 z-30 shadow-xs">
        <div className="container mx-auto px-3 sm:px-4 py-3">
          {/* Step pills — scrollable on mobile */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
            {steps.map((step, i) => (
              <button
                type="button"
                key={step.label}
                onClick={() => onStepClick(i)}
                data-ocid={`step-pill-${i}`}
                aria-current={i === currentStep ? "step" : undefined}
                className={[
                  "flex items-center gap-1 px-2 py-1.5 rounded-full text-[10px] font-medium whitespace-nowrap transition-smooth shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[30px]",
                  i === currentStep
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : i < currentStep
                      ? "bg-accent/15 text-accent border border-accent/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent",
                ].join(" ")}
              >
                {i < currentStep ? (
                  <Check className="w-2.5 h-2.5 shrink-0" />
                ) : (
                  <span className="w-3 h-3 rounded-full bg-current/20 flex items-center justify-center text-[8px] font-bold shrink-0">
                    {i + 1}
                  </span>
                )}
                <span className="hidden sm:inline text-[11px]">
                  {step.shortLabel ?? step.label}
                </span>
                <span className="sm:hidden">
                  {step.shortLabel ?? step.label}
                </span>
              </button>
            ))}
          </div>

          {/* Progress fill */}
          <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={false}
              animate={{
                width: `${((currentStep + 1) / steps.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-2xl flex-1">
        {/* Header row: step title + save indicator */}
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-0.5">
              Step {currentStep + 1} of {steps.length}
            </p>
            <h2 className="font-display text-2xl font-bold text-foreground leading-tight">
              {steps[currentStep]?.label}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0 mt-1">
            {saveStatus === "saving" && (
              <span className="text-xs text-muted-foreground animate-pulse">
                Saving…
              </span>
            )}
            {saveStatus === "saved" && lastSaved && (
              <Badge variant="secondary" className="text-xs gap-1">
                <Check className="w-3 h-3" /> Saved
              </Badge>
            )}
            {saveStatus === "error" && (
              <span className="text-xs text-destructive">Save failed</span>
            )}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onSave}
              disabled={isSaving}
              className="gap-1 text-xs"
              data-ocid="manual-save-btn"
            >
              <Save className="w-3 h-3" />
              <span className="hidden sm:inline">Save</span>
            </Button>
          </div>
        </div>

        {/* Step content with animation */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22 }}
        >
          {children}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onPrev}
            disabled={currentStep === 0}
            className="gap-1 transition-smooth"
            data-ocid="step-prev-btn"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>

          {isLastStep ? (
            <Button
              type="button"
              onClick={onFinish}
              className="gap-1 transition-smooth"
              data-ocid="step-finish-btn"
            >
              Save & Finish <Check className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={onNext}
              className="gap-1 transition-smooth"
              data-ocid="step-next-btn"
            >
              Save & Continue <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
