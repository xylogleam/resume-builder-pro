import { useEffect, useRef, useState } from "react";
import { useResumeStore } from "../store/resumeStore";
import TemplateClassic from "./TemplateClassic";
import { templateRegistry } from "./templateRegistry";

interface Props {
  isPrint?: boolean;
}

export default function ResumePreview({ isPrint = false }: Props) {
  const { currentResume, selectedTemplate } = useResumeStore();

  const TemplateComponent =
    templateRegistry[selectedTemplate] ?? TemplateClassic;

  // Responsive scale: measure wrapper width and compute scale factor
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (isPrint) return;

    const updateScale = () => {
      if (wrapperRef.current) {
        // A4 at 96 DPI ≈ 794px wide. Scale to fit wrapper.
        const wrapperWidth = wrapperRef.current.offsetWidth;
        const a4Width = 794;
        const newScale = Math.min(1, wrapperWidth / a4Width);
        setScale(newScale);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [isPrint]);

  if (isPrint) {
    // Print / capture mode: no scaling, raw layout
    return (
      <div
        className="w-full bg-white overflow-hidden"
        style={{ minHeight: "297mm" }}
      >
        <div id="resume-preview-container" className="w-full">
          <TemplateComponent data={currentResume} isPrint={true} />
        </div>
      </div>
    );
  }

  // Screen preview: scale to fit container, no horizontal scroll
  return (
    <div
      ref={wrapperRef}
      className="w-full overflow-hidden bg-muted/20 rounded-lg border border-border shadow-card"
      style={{ minHeight: "300px" }}
    >
      <div
        style={{
          height: `calc(${scale} * 100%)`,
          position: "relative",
        }}
      >
        <div
          id="resume-preview-container"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: `${100 / scale}%`,
          }}
        >
          <TemplateComponent data={currentResume} isPrint={false} />
        </div>
      </div>
    </div>
  );
}
