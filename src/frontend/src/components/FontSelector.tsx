/**
 * FontSelector.tsx
 * Step 12: Text Customization — Font Size, Font Style, Line Spacing
 */
import { Card } from "@/components/ui/card";
import { motion } from "motion/react";
import {
  FONT_SIZE_MAP,
  FONT_STYLE_MAP,
  type FontSizeOption,
  type FontStyleOption,
  LINE_SPACING_MAP,
  type LineSpacingOption,
  useResumeStore,
} from "../store/resumeStore";

// ── Font Size Options ─────────────────────────────────────────────────────────
const fontSizeOptions: { value: FontSizeOption; label: string; pt: string }[] =
  [
    { value: "small", label: "Small", pt: "10pt" },
    { value: "normal", label: "Normal", pt: "11pt" },
    { value: "medium", label: "Medium", pt: "12pt" },
    { value: "large", label: "Large", pt: "13pt" },
    { value: "xlarge", label: "Extra Large", pt: "14pt" },
  ];

// ── Font Style Options ────────────────────────────────────────────────────────
const fontStyleOptions: {
  value: FontStyleOption;
  label: string;
  font: string;
}[] = [
  { value: "default", label: "Default", font: "Arial" },
  { value: "classic", label: "Classic", font: "Times New Roman" },
  { value: "modern", label: "Modern", font: "Calibri" },
  { value: "elegant", label: "Elegant", font: "Georgia" },
  { value: "professional", label: "Professional", font: "Helvetica" },
  { value: "tech", label: "Tech", font: "Courier New" },
  { value: "clean", label: "Clean", font: "Trebuchet MS" },
  { value: "academic", label: "Academic", font: "Palatino" },
];

// ── Line Spacing Options ──────────────────────────────────────────────────────
const lineSpacingOptions: {
  value: LineSpacingOption;
  label: string;
  multiplier: string;
  icon: string;
}[] = [
  { value: "compact", label: "Compact", multiplier: "1.0×", icon: "≡" },
  { value: "normal", label: "Normal", multiplier: "1.2×", icon: "☰" },
  { value: "relaxed", label: "Relaxed", multiplier: "1.4×", icon: "⋮⋮" },
  { value: "spacious", label: "Spacious", multiplier: "1.6×", icon: "↕" },
];

// ── Section heading ───────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="w-1 h-6 rounded-full bg-accent" />
      <h3 className="font-display font-semibold text-foreground text-base">
        {children}
      </h3>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function FontSelector() {
  const {
    fontSize,
    fontStyle,
    lineSpacing,
    setFontSize,
    setFontStyle,
    setLineSpacing,
  } = useResumeStore();

  return (
    <div className="flex flex-col gap-6">
      {/* Font Size */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <Card className="p-5 shadow-card">
          <SectionTitle>Font Size</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {fontSizeOptions.map(({ value, label, pt }) => {
              const active = fontSize === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFontSize(value)}
                  data-ocid={`font-size-${value}`}
                  className={[
                    "flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "border-accent bg-accent/8 shadow-sm"
                      : "border-border bg-card hover:border-accent/50 hover:bg-accent/4",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "font-semibold transition-smooth",
                      active ? "text-accent" : "text-foreground",
                    ].join(" ")}
                    style={{
                      fontSize: `${FONT_SIZE_MAP[value]}px`,
                    }}
                  >
                    Aa
                  </span>
                  <span
                    className={[
                      "text-xs font-medium",
                      active ? "text-accent" : "text-foreground",
                    ].join(" ")}
                  >
                    {label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {pt}
                  </span>
                  {active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </button>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Font Style */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
      >
        <Card className="p-5 shadow-card">
          <SectionTitle>Font Style</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {fontStyleOptions.map(({ value, label, font }) => {
              const active = fontStyle === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFontStyle(value)}
                  data-ocid={`font-style-${value}`}
                  className={[
                    "flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "border-accent bg-accent/8 shadow-sm"
                      : "border-border bg-card hover:border-accent/50 hover:bg-accent/4",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "text-base font-medium transition-smooth",
                      active ? "text-accent" : "text-foreground",
                    ].join(" ")}
                    style={{ fontFamily: font }}
                  >
                    {font.split(" ")[0]}
                  </span>
                  <span
                    className={[
                      "text-xs font-medium",
                      active ? "text-accent" : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {label}
                  </span>
                  {active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </button>
              );
            })}
          </div>
          {/* Preview band */}
          <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border">
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
              Preview
            </p>
            <p
              className="text-sm text-foreground"
              style={{
                fontFamily: FONT_STYLE_MAP[fontStyle],
                fontSize: `${FONT_SIZE_MAP[fontSize]}px`,
                lineHeight: LINE_SPACING_MAP[lineSpacing],
              }}
            >
              John Ahmed — Software Engineer · Karachi, Pakistan
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Line Spacing */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-5 shadow-card">
          <SectionTitle>Line Spacing</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {lineSpacingOptions.map(({ value, label, multiplier, icon }) => {
              const active = lineSpacing === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLineSpacing(value)}
                  data-ocid={`line-spacing-${value}`}
                  className={[
                    "flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "border-accent bg-accent/8 shadow-sm"
                      : "border-border bg-card hover:border-accent/50 hover:bg-accent/4",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "text-xl transition-smooth",
                      active ? "text-accent" : "text-foreground",
                    ].join(" ")}
                  >
                    {icon}
                  </span>
                  <span
                    className={[
                      "text-xs font-semibold",
                      active ? "text-accent" : "text-foreground",
                    ].join(" ")}
                  >
                    {label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {multiplier}
                  </span>
                  {active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </button>
              );
            })}
          </div>
          {/* Visual spacing preview */}
          <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border space-y-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
              Spacing preview
            </p>
            {["Education", "Work Experience", "Skills"].map((line) => (
              <p
                key={line}
                className="text-xs text-foreground"
                style={{ lineHeight: LINE_SPACING_MAP[lineSpacing] }}
              >
                {line}
              </p>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
