import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GripVertical } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Props {
  sectionOrder: string[];
  onChange: (order: string[]) => void;
}

const SECTION_META: Record<
  string,
  { label: string; icon: string; color: string }
> = {
  aboutMe: {
    label: "About Me",
    icon: "👤",
    color: "bg-chart-4/10 text-chart-4",
  },
  qualifications: {
    label: "Qualifications",
    icon: "🎓",
    color: "bg-primary/10 text-primary",
  },
  workExperience: {
    label: "Work Experience",
    icon: "💼",
    color: "bg-accent/10 text-accent",
  },
  skills: { label: "Skills", icon: "🛠️", color: "bg-chart-2/10 text-chart-2" },
  projects: {
    label: "Projects",
    icon: "📁",
    color: "bg-secondary text-secondary-foreground",
  },
  languages: {
    label: "Languages",
    icon: "🌐",
    color: "bg-chart-3/10 text-chart-3",
  },
  references: {
    label: "References",
    icon: "👥",
    color: "bg-chart-1/10 text-chart-1",
  },
};

// Touch-friendly drag-and-drop with HTML5 DnD
export default function SectionOrderPanel({ sectionOrder, onChange }: Props) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  // Only include sections that have meta (exclude personalDetails from reordering)
  const reorderableSections = sectionOrder.filter((s) => s in SECTION_META);

  const handleDragStart = (i: number) => {
    setDragIdx(i);
  };

  const handleDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    setOverIdx(i);
  };

  const handleDrop = (e: React.DragEvent, dropIdx: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === dropIdx) {
      setDragIdx(null);
      setOverIdx(null);
      return;
    }
    const updated = [...reorderableSections];
    const [moved] = updated.splice(dragIdx, 1);
    updated.splice(dropIdx, 0, moved);
    // Rebuild the full order: keep personalDetails at front, then reordered
    const full = sectionOrder.filter((s) => !(s in SECTION_META));
    onChange([...full, ...updated]);
    setDragIdx(null);
    setOverIdx(null);
  };

  const handleDragEnd = () => {
    setDragIdx(null);
    setOverIdx(null);
  };

  // Move up/down for keyboard/touch accessibility
  const moveSection = (i: number, dir: -1 | 1) => {
    const updated = [...reorderableSections];
    const target = i + dir;
    if (target < 0 || target >= updated.length) return;
    [updated[i], updated[target]] = [updated[target], updated[i]];
    const full = sectionOrder.filter((s) => !(s in SECTION_META));
    onChange([...full, ...updated]);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm text-muted-foreground">
          Drag rows to rearrange how sections appear in your resume
        </span>
      </div>

      {reorderableSections.map((section, i) => {
        const meta = SECTION_META[section];
        const isDragging = dragIdx === i;
        const isOver = overIdx === i && dragIdx !== null && dragIdx !== i;

        return (
          <motion.div key={section} layout transition={{ duration: 0.18 }}>
            <div
              draggable
              onDragStart={() => handleDragStart(i)}
              onDragOver={(e) => handleDragOver(e, i)}
              onDrop={(e) => handleDrop(e, i)}
              onDragEnd={handleDragEnd}
              data-ocid={`section-order-${section}`}
              className={[
                "flex items-center gap-3 p-3.5 rounded-xl border bg-card transition-smooth cursor-grab active:cursor-grabbing select-none",
                isDragging
                  ? "opacity-40 border-accent scale-[0.98]"
                  : "hover:shadow-hover",
                isOver
                  ? "border-accent bg-accent/5 scale-[1.01]"
                  : "border-border",
              ].join(" ")}
            >
              <GripVertical className="w-5 h-5 text-muted-foreground shrink-0" />

              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-base ${meta.color}`}
              >
                {meta.icon}
              </div>

              <span className="text-sm font-medium text-foreground flex-1">
                {meta.label}
              </span>

              <Badge
                variant="secondary"
                className="text-xs font-bold tabular-nums"
              >
                {i + 1}
              </Badge>

              {/* Keyboard move buttons */}
              <div
                className="flex flex-col gap-0.5"
                aria-label={`Move ${meta.label}`}
              >
                <button
                  type="button"
                  onClick={() => moveSection(i, -1)}
                  disabled={i === 0}
                  className="w-5 h-4 flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 transition-smooth"
                  aria-label={`Move ${meta.label} up`}
                >
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <title>Up</title>
                    <path d="M5 0L10 6H0L5 0Z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(i, 1)}
                  disabled={i === reorderableSections.length - 1}
                  className="w-5 h-4 flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 transition-smooth"
                  aria-label={`Move ${meta.label} down`}
                >
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <title>Down</title>
                    <path d="M5 6L0 0H10L5 6Z" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}

      <p className="text-xs text-muted-foreground text-center pt-1">
        Personal Details always appears first
      </p>
    </div>
  );
}
