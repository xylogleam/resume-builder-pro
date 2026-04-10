import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb, User } from "lucide-react";

interface Props {
  aboutMe: string;
  onChange: (value: string) => void;
}

const MAX_CHARS = 500;

const TIPS = [
  "Start with your professional role or area of study",
  "Mention your key strengths or achievements",
  "Keep it to 2–4 concise sentences",
  "Write in first or third person — stay consistent",
];

const EXAMPLES = [
  "Dedicated Computer Science student with a passion for software development and problem-solving. Experienced in Python and web technologies, with strong communication skills and a drive to deliver quality results.",
  "Motivated fresh graduate with expertise in accounting and finance. Seeking to apply analytical skills and academic knowledge to contribute to a dynamic organization.",
];

export default function FormStepAboutMe({ aboutMe, onChange }: Props) {
  const remaining = MAX_CHARS - aboutMe.length;
  const isOverLimit = remaining < 0;
  const isNearLimit = remaining < 60 && !isOverLimit;

  return (
    <div className="flex flex-col gap-4">
      {/* Tips card */}
      <Card className="p-4 bg-muted/40 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Writing Tips
          </span>
        </div>
        <ul className="flex flex-col gap-1">
          {TIPS.map((tip) => (
            <li
              key={tip}
              className="flex items-start gap-2 text-xs text-muted-foreground"
            >
              <span className="text-accent mt-0.5 shrink-0">✦</span>
              {tip}
            </li>
          ))}
        </ul>
      </Card>

      {/* Main textarea */}
      <Card className="p-5 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground text-sm">
              About Me
            </h3>
            <p className="text-xs text-muted-foreground">
              A short professional summary about yourself
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="about-me" className="text-sm">
            Professional Summary
          </Label>
          <Textarea
            id="about-me"
            rows={5}
            maxLength={MAX_CHARS + 10}
            placeholder="e.g. Motivated Computer Science graduate with a passion for software development…"
            value={aboutMe}
            onChange={(e) => onChange(e.target.value)}
            data-ocid="about-me-textarea"
            className="resize-none leading-relaxed"
          />
          <div className="flex justify-between items-center mt-1">
            <p
              className={[
                "text-xs",
                isOverLimit
                  ? "text-destructive font-medium"
                  : isNearLimit
                    ? "text-amber-500"
                    : "text-muted-foreground",
              ].join(" ")}
            >
              {isOverLimit
                ? `${Math.abs(remaining)} characters over limit`
                : `${aboutMe.length} / ${MAX_CHARS} characters`}
            </p>
            {aboutMe.length === 0 && (
              <span className="text-xs text-muted-foreground/60 italic">
                Optional — but highly recommended
              </span>
            )}
          </div>
        </div>
      </Card>

      {/* Example texts */}
      <Card className="p-4 bg-muted/20 shadow-card">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Examples
        </p>
        <div className="flex flex-col gap-3">
          {EXAMPLES.map((ex, i) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: stable list
              key={i}
              type="button"
              onClick={() => onChange(ex)}
              data-ocid={`about-me-example-${i}`}
              className="text-left text-xs text-muted-foreground border border-border rounded-lg p-3 hover:border-accent hover:bg-accent/5 hover:text-foreground transition-smooth leading-relaxed"
            >
              <span className="text-accent font-medium mr-1">Use this →</span>
              {ex}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
